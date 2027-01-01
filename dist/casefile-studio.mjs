var Ty = Object.defineProperty;
var Cy = (r, s, c) => s in r ? Ty(r, s, { enumerable: !0, configurable: !0, writable: !0, value: c }) : r[s] = c;
var gt = (r, s, c) => Cy(r, typeof s != "symbol" ? s + "" : s, c);
function Ny(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Xr = { exports: {} }, vt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gp;
function Ay() {
  if (Gp) return vt;
  Gp = 1;
  var r = Symbol.for("react.transitional.element"), s = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), g = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), v = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), _ = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), T = Symbol.for("react.view_transition"), q = Symbol.iterator;
  function F(x) {
    return x === null || typeof x != "object" ? null : (x = q && x[q] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var nt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, $ = Object.assign, dt = {};
  function mt(x, H, ut) {
    this.props = x, this.context = H, this.refs = dt, this.updater = ut || nt;
  }
  mt.prototype.isReactComponent = {}, mt.prototype.setState = function(x, H) {
    if (typeof x != "object" && typeof x != "function" && x != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, x, H, "setState");
  }, mt.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function W() {
  }
  W.prototype = mt.prototype;
  function Z(x, H, ut) {
    this.props = x, this.context = H, this.refs = dt, this.updater = ut || nt;
  }
  var ot = Z.prototype = new W();
  ot.constructor = Z, $(ot, mt.prototype), ot.isPureReactComponent = !0;
  var ct = Array.isArray;
  function V() {
  }
  var J = { H: null, A: null, T: null, S: null }, it = Object.prototype.hasOwnProperty;
  function R(x, H, ut) {
    var st = ut.ref;
    return {
      $$typeof: r,
      type: x,
      key: H,
      ref: st !== void 0 ? st : null,
      props: ut
    };
  }
  function ft(x, H) {
    return R(x.type, H, x.props);
  }
  function _t(x) {
    return typeof x == "object" && x !== null && x.$$typeof === r;
  }
  function Ot(x) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(ut) {
      return H[ut];
    });
  }
  var Bt = /\/+/g;
  function j(x, H) {
    return typeof x == "object" && x !== null && x.key != null ? Ot("" + x.key) : H.toString(36);
  }
  function D(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (typeof x.status == "string" ? x.then(V, V) : (x.status = "pending", x.then(
          function(H) {
            x.status === "pending" && (x.status = "fulfilled", x.value = H);
          },
          function(H) {
            x.status === "pending" && (x.status = "rejected", x.reason = H);
          }
        )), x.status) {
          case "fulfilled":
            return x.value;
          case "rejected":
            throw x.reason;
        }
    }
    throw x;
  }
  function B(x, H, ut, st, k) {
    var Y = typeof x;
    (Y === "undefined" || Y === "boolean") && (x = null);
    var at = !1;
    if (x === null) at = !0;
    else
      switch (Y) {
        case "bigint":
        case "string":
        case "number":
          at = !0;
          break;
        case "object":
          switch (x.$$typeof) {
            case r:
            case s:
              at = !0;
              break;
            case A:
              return at = x._init, B(
                at(x._payload),
                H,
                ut,
                st,
                k
              );
          }
      }
    if (at)
      return k = k(x), at = st === "" ? "." + j(x, 0) : st, ct(k) ? (ut = "", at != null && (ut = at.replace(Bt, "$&/") + "/"), B(k, H, ut, "", function(ie) {
        return ie;
      })) : k != null && (_t(k) && (k = ft(
        k,
        ut + (k.key == null || x && x.key === k.key ? "" : ("" + k.key).replace(
          Bt,
          "$&/"
        ) + "/") + at
      )), H.push(k)), 1;
    at = 0;
    var X = st === "" ? "." : st + ":";
    if (ct(x))
      for (var tt = 0; tt < x.length; tt++)
        st = x[tt], Y = X + j(st, tt), at += B(
          st,
          H,
          ut,
          Y,
          k
        );
    else if (tt = F(x), typeof tt == "function")
      for (x = tt.call(x), tt = 0; !(st = x.next()).done; )
        st = st.value, Y = X + j(st, tt++), at += B(
          st,
          H,
          ut,
          Y,
          k
        );
    else if (Y === "object") {
      if (typeof x.then == "function")
        return B(
          D(x),
          H,
          ut,
          st,
          k
        );
      throw H = String(x), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return at;
  }
  function L(x, H, ut) {
    if (x == null) return x;
    var st = [], k = 0;
    return B(x, st, "", "", function(Y) {
      return H.call(ut, Y, k++);
    }), st;
  }
  function I(x) {
    if (x._status === -1) {
      var H = x._result, ut = H();
      ut.then(
        function(st) {
          (x._status === 0 || x._status === -1) && (x._status = 1, x._result = st, ut.status === void 0 && (ut.status = "fulfilled", ut.value = st));
        },
        function(st) {
          (x._status === 0 || x._status === -1) && (x._status = 2, x._result = st, ut.status === void 0 && (ut.status = "rejected", ut.reason = st));
        }
      ), x._status === -1 && (x._status = 0, x._result = ut);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(x) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof x == "object" && x !== null && typeof x.message == "string" ? String(x.message) : String(x),
        error: x
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", x);
      return;
    }
    console.error(x);
  };
  function Jt(x) {
    var H = J.T, ut = {};
    ut.types = H !== null ? H.types : null, J.T = ut;
    try {
      var st = x(), k = J.S;
      k !== null && k(ut, st), typeof st == "object" && st !== null && typeof st.then == "function" && st.then(V, ht);
    } catch (Y) {
      ht(Y);
    } finally {
      H !== null && ut.types !== null && (H.types = ut.types), J.T = H;
    }
  }
  function Ae(x) {
    var H = J.T;
    if (H !== null) {
      var ut = H.types;
      ut === null ? H.types = [x] : ut.indexOf(x) === -1 && ut.push(x);
    } else Jt(Ae.bind(null, x));
  }
  var ea = {
    map: L,
    forEach: function(x, H, ut) {
      L(
        x,
        function() {
          H.apply(this, arguments);
        },
        ut
      );
    },
    count: function(x) {
      var H = 0;
      return L(x, function() {
        H++;
      }), H;
    },
    toArray: function(x) {
      return L(x, function(H) {
        return H;
      }) || [];
    },
    only: function(x) {
      if (!_t(x))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return x;
    }
  };
  return vt.Activity = h, vt.Children = ea, vt.Component = mt, vt.Fragment = c, vt.Profiler = g, vt.PureComponent = Z, vt.StrictMode = o, vt.Suspense = y, vt.ViewTransition = T, vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J, vt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(x) {
      return J.H.useMemoCache(x);
    }
  }, vt.addTransitionType = Ae, vt.cache = function(x) {
    return function() {
      return x.apply(null, arguments);
    };
  }, vt.cacheSignal = function() {
    return null;
  }, vt.cloneElement = function(x, H, ut) {
    if (x == null)
      throw Error(
        "The argument must be a React element, but you passed " + x + "."
      );
    var st = $({}, x.props), k = x.key;
    if (H != null)
      for (Y in H.key !== void 0 && (k = "" + H.key), H)
        !it.call(H, Y) || Y === "key" || Y === "__self" || Y === "__source" || Y === "ref" && H.ref === void 0 || (st[Y] = H[Y]);
    var Y = arguments.length - 2;
    if (Y === 1) st.children = ut;
    else if (1 < Y) {
      for (var at = Array(Y), X = 0; X < Y; X++)
        at[X] = arguments[X + 2];
      st.children = at;
    }
    return R(x.type, k, st);
  }, vt.createContext = function(x) {
    return x = {
      $$typeof: v,
      _currentValue: x,
      _currentValue2: x,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, x.Provider = x, x.Consumer = {
      $$typeof: S,
      _context: x
    }, x;
  }, vt.createElement = function(x, H, ut) {
    var st, k = {}, Y = null;
    if (H != null)
      for (st in H.key !== void 0 && (Y = "" + H.key), H)
        it.call(H, st) && st !== "key" && st !== "__self" && st !== "__source" && (k[st] = H[st]);
    var at = arguments.length - 2;
    if (at === 1) k.children = ut;
    else if (1 < at) {
      for (var X = Array(at), tt = 0; tt < at; tt++)
        X[tt] = arguments[tt + 2];
      k.children = X;
    }
    if (x && x.defaultProps)
      for (st in at = x.defaultProps, at)
        k[st] === void 0 && (k[st] = at[st]);
    return R(x, Y, k);
  }, vt.createRef = function() {
    return { current: null };
  }, vt.forwardRef = function(x) {
    return { $$typeof: p, render: x };
  }, vt.isValidElement = _t, vt.lazy = function(x) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: x },
      _init: I
    };
  }, vt.memo = function(x, H) {
    return {
      $$typeof: _,
      type: x,
      compare: H === void 0 ? null : H
    };
  }, vt.startTransition = Jt, vt.unstable_useCacheRefresh = function() {
    return J.H.useCacheRefresh();
  }, vt.use = function(x) {
    return J.H.use(x);
  }, vt.useActionState = function(x, H, ut) {
    return J.H.useActionState(x, H, ut);
  }, vt.useCallback = function(x, H) {
    return J.H.useCallback(x, H);
  }, vt.useContext = function(x) {
    return J.H.useContext(x);
  }, vt.useDebugValue = function() {
  }, vt.useDeferredValue = function(x, H) {
    return J.H.useDeferredValue(x, H);
  }, vt.useEffect = function(x, H) {
    return J.H.useEffect(x, H);
  }, vt.useEffectEvent = function(x) {
    return J.H.useEffectEvent(x);
  }, vt.useId = function() {
    return J.H.useId();
  }, vt.useImperativeHandle = function(x, H, ut) {
    return J.H.useImperativeHandle(x, H, ut);
  }, vt.useInsertionEffect = function(x, H) {
    return J.H.useInsertionEffect(x, H);
  }, vt.useLayoutEffect = function(x, H) {
    return J.H.useLayoutEffect(x, H);
  }, vt.useMemo = function(x, H) {
    return J.H.useMemo(x, H);
  }, vt.useOptimistic = function(x, H) {
    return J.H.useOptimistic(x, H);
  }, vt.useReducer = function(x, H, ut) {
    return J.H.useReducer(x, H, ut);
  }, vt.useRef = function(x) {
    return J.H.useRef(x);
  }, vt.useState = function(x) {
    return J.H.useState(x);
  }, vt.useSyncExternalStore = function(x, H, ut) {
    return J.H.useSyncExternalStore(
      x,
      H,
      ut
    );
  }, vt.useTransition = function() {
    return J.H.useTransition();
  }, vt.version = "19.3.1", vt;
}
var Yp;
function no() {
  return Yp || (Yp = 1, Xr.exports = Ay()), Xr.exports;
}
var Q = no();
const Wr = /* @__PURE__ */ Ny(Q);
var Qr = { exports: {} }, Di = {}, Zr = { exports: {} }, Kr = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vp;
function zy() {
  return Vp || (Vp = 1, (function(r) {
    function s(D, B) {
      var L = D.length;
      D.push(B);
      t: for (; 0 < L; ) {
        var I = L - 1 >>> 1, ht = D[I];
        if (0 < g(ht, B))
          D[I] = B, D[L] = ht, L = I;
        else break t;
      }
    }
    function c(D) {
      return D.length === 0 ? null : D[0];
    }
    function o(D) {
      if (D.length === 0) return null;
      var B = D[0], L = D.pop();
      if (L !== B) {
        D[0] = L;
        t: for (var I = 0, ht = D.length, Jt = ht >>> 1; I < Jt; ) {
          var Ae = 2 * (I + 1) - 1, ea = D[Ae], x = Ae + 1, H = D[x];
          if (0 > g(ea, L))
            x < ht && 0 > g(H, ea) ? (D[I] = H, D[x] = L, I = x) : (D[I] = ea, D[Ae] = L, I = Ae);
          else if (x < ht && 0 > g(H, L))
            D[I] = H, D[x] = L, I = x;
          else break t;
        }
      }
      return B;
    }
    function g(D, B) {
      var L = D.sortIndex - B.sortIndex;
      return L !== 0 ? L : D.id - B.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var S = performance;
      r.unstable_now = function() {
        return S.now();
      };
    } else {
      var v = Date, p = v.now();
      r.unstable_now = function() {
        return v.now() - p;
      };
    }
    var y = [], _ = [], A = 1, h = null, T = 3, q = !1, F = !1, nt = !1, $ = !1, dt = typeof setTimeout == "function" ? setTimeout : null, mt = typeof clearTimeout == "function" ? clearTimeout : null, W = typeof setImmediate < "u" ? setImmediate : null;
    function Z(D) {
      for (var B = c(_); B !== null; ) {
        if (B.callback === null) o(_);
        else if (B.startTime <= D)
          o(_), B.sortIndex = B.expirationTime, s(y, B);
        else break;
        B = c(_);
      }
    }
    function ot(D) {
      if (nt = !1, Z(D), !F)
        if (c(y) !== null)
          F = !0, ct || (ct = !0, _t());
        else {
          var B = c(_);
          B !== null && j(ot, B.startTime - D);
        }
    }
    var ct = !1, V = -1, J = 5, it = -1;
    function R() {
      return $ ? !0 : !(r.unstable_now() - it < J);
    }
    function ft() {
      if ($ = !1, ct) {
        var D = r.unstable_now();
        it = D;
        var B = !0;
        try {
          t: {
            F = !1, nt && (nt = !1, mt(V), V = -1), q = !0;
            var L = T;
            try {
              e: {
                for (Z(D), h = c(y); h !== null && !(h.expirationTime > D && R()); ) {
                  var I = h.callback;
                  if (typeof I == "function") {
                    h.callback = null, T = h.priorityLevel;
                    var ht = I(
                      h.expirationTime <= D
                    );
                    if (D = r.unstable_now(), typeof ht == "function") {
                      h.callback = ht, Z(D), B = !0;
                      break e;
                    }
                    h === c(y) && o(y), Z(D);
                  } else o(y);
                  h = c(y);
                }
                if (h !== null) B = !0;
                else {
                  var Jt = c(_);
                  Jt !== null && j(
                    ot,
                    Jt.startTime - D
                  ), B = !1;
                }
              }
              break t;
            } finally {
              h = null, T = L, q = !1;
            }
            B = void 0;
          }
        } finally {
          B ? _t() : ct = !1;
        }
      }
    }
    var _t;
    if (typeof W == "function")
      _t = function() {
        W(ft);
      };
    else if (typeof MessageChannel < "u") {
      var Ot = new MessageChannel(), Bt = Ot.port2;
      Ot.port1.onmessage = ft, _t = function() {
        Bt.postMessage(null);
      };
    } else
      _t = function() {
        dt(ft, 0);
      };
    function j(D, B) {
      V = dt(function() {
        D(r.unstable_now());
      }, B);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, r.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : J = 0 < D ? Math.floor(1e3 / D) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, r.unstable_next = function(D) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = T;
      }
      var L = T;
      T = B;
      try {
        return D();
      } finally {
        T = L;
      }
    }, r.unstable_requestPaint = function() {
      $ = !0;
    }, r.unstable_runWithPriority = function(D, B) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var L = T;
      T = D;
      try {
        return B();
      } finally {
        T = L;
      }
    }, r.unstable_scheduleCallback = function(D, B, L) {
      var I = r.unstable_now();
      switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? I + L : I) : L = I, D) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = L + ht, D = {
        id: A++,
        callback: B,
        priorityLevel: D,
        startTime: L,
        expirationTime: ht,
        sortIndex: -1
      }, L > I ? (D.sortIndex = L, s(_, D), c(y) === null && D === c(_) && (nt ? (mt(V), V = -1) : nt = !0, j(ot, L - I))) : (D.sortIndex = ht, s(y, D), F || q || (F = !0, ct || (ct = !0, _t()))), D;
    }, r.unstable_shouldYield = R, r.unstable_wrapCallback = function(D) {
      var B = T;
      return function() {
        var L = T;
        T = B;
        try {
          return D.apply(this, arguments);
        } finally {
          T = L;
        }
      };
    };
  })(Kr)), Kr;
}
var Xp;
function _y() {
  return Xp || (Xp = 1, Zr.exports = zy()), Zr.exports;
}
var Jr = { exports: {} }, ge = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qp;
function My() {
  if (Qp) return ge;
  Qp = 1;
  var r = no();
  function s(A) {
    var h = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        h += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + A + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var o = {
    d: {
      f: c,
      r: function() {
        throw Error(s(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, g = Symbol.for("react.portal"), S = Symbol.for("react.recoverable"), v = Symbol.for("react.optimistic_key");
  function p(A, h, T) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: g,
      key: q == null ? null : q === v ? v : "" + q,
      children: A,
      containerInfo: h,
      implementation: T
    };
  }
  var y = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _(A, h) {
    if (A === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ge.browser = function(A) {
    return { $$typeof: S, _reason: A };
  }, ge.createPortal = function(A, h) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(s(299));
    return p(A, h, null, T);
  }, ge.flushSync = function(A) {
    var h = y.T, T = o.p;
    try {
      if (y.T = null, o.p = 2, A) return A();
    } finally {
      y.T = h, o.p = T, o.d.f();
    }
  }, ge.preconnect = function(A, h) {
    typeof A == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, o.d.C(A, h));
  }, ge.prefetchDNS = function(A) {
    typeof A == "string" && o.d.D(A);
  }, ge.preinit = function(A, h) {
    if (typeof A == "string" && h && typeof h.as == "string") {
      var T = h.as, q = _(T, h.crossOrigin), F = typeof h.integrity == "string" ? h.integrity : void 0, nt = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      T === "style" ? o.d.S(
        A,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: q,
          integrity: F,
          fetchPriority: nt
        }
      ) : T === "script" && o.d.X(A, {
        crossOrigin: q,
        integrity: F,
        fetchPriority: nt,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, ge.preinitModule = function(A, h) {
    if (typeof A == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var T = _(
            h.as,
            h.crossOrigin
          );
          o.d.M(A, {
            crossOrigin: T,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && o.d.M(A);
  }, ge.preload = function(A, h) {
    if (typeof A == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var T = h.as, q = _(T, h.crossOrigin);
      o.d.L(A, T, {
        crossOrigin: q,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, ge.preloadModule = function(A, h) {
    if (typeof A == "string")
      if (h) {
        var T = _(h.as, h.crossOrigin);
        o.d.m(A, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: T,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else o.d.m(A);
  }, ge.requestFormReset = function(A) {
    o.d.r(A);
  }, ge.unstable_batchedUpdates = function(A, h) {
    return A(h);
  }, ge.useFormState = function(A, h, T) {
    return y.H.useFormState(A, h, T);
  }, ge.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, ge.version = "19.3.1", ge;
}
var Zp;
function Oy() {
  if (Zp) return Jr.exports;
  Zp = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (s) {
        console.error(s);
      }
  }
  return r(), Jr.exports = My(), Jr.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kp;
function Dy() {
  if (Kp) return Di;
  Kp = 1;
  var r = _y(), s = no(), c = Oy();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function g(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function S(t) {
    for (var e = t, a = e; a && !a.alternate; )
      e = a, (e.flags & 4098) !== 0 && (t = e.return), a = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function v(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function p(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (S(t) !== t)
      throw Error(o(188));
  }
  function _(t) {
    var e = t.alternate;
    if (!e) {
      if (e = S(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var a = t, l = e; ; ) {
      var n = a.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === a) return y(n), t;
          if (i === l) return y(n), e;
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) a = n, l = i;
      else {
        for (var u = !1, f = n.child; f; ) {
          if (f === a) {
            u = !0, a = n, l = i;
            break;
          }
          if (f === l) {
            u = !0, l = n, a = i;
            break;
          }
          f = f.sibling;
        }
        if (!u) {
          for (f = i.child; f; ) {
            if (f === a) {
              u = !0, a = i, l = n;
              break;
            }
            if (f === l) {
              u = !0, l = i, a = n;
              break;
            }
            f = f.sibling;
          }
          if (!u) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? t : e;
  }
  function A(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = A(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function h(t, e, a, l, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, l, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && h(
        t.child,
        e,
        a,
        l,
        n,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function T(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function q(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function F(t) {
    var e = [null, null], a = T(t);
    return a === null || nt(
      e,
      t,
      a.child,
      { foundSelf: !1 }
    ), e;
  }
  function nt(t, e, a, l) {
    for (; a !== null; ) {
      if (a === e) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return t[1] = a, !0;
        t[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && nt(
        t,
        e,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function $(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var dt = null, mt = null;
  function W(t, e, a) {
    return t === a ? !0 : t === e ? (dt = t, !0) : !1;
  }
  function Z(t, e, a) {
    return t === a ? (mt = t, !1) : t === e ? (mt !== null && (dt = t), !0) : !1;
  }
  function ot(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ct(t, e, a) {
    for (var l = 0, n = t; n; n = a(n)) l++;
    n = 0;
    for (var i = e; i; i = a(i)) n++;
    for (; 0 < l - n; ) t = a(t), l--;
    for (; 0 < n - l; ) e = a(e), n--;
    for (; l--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = a(t), e = a(e);
    }
    return null;
  }
  var V = Object.assign, J = Symbol.for("react.element"), it = Symbol.for("react.transitional.element"), R = Symbol.for("react.portal"), ft = Symbol.for("react.fragment"), _t = Symbol.for("react.strict_mode"), Ot = Symbol.for("react.profiler"), Bt = Symbol.for("react.consumer"), j = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), B = Symbol.for("react.suspense"), L = Symbol.for("react.suspense_list"), I = Symbol.for("react.memo"), ht = Symbol.for("react.lazy"), Jt = Symbol.for("react.activity"), Ae = Symbol.for("react.legacy_hidden"), ea = Symbol.for("react.memo_cache_sentinel"), x = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), ut = Symbol.iterator;
  function st(t) {
    return t === null || typeof t != "object" ? null : (t = ut && t[ut] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var k = Symbol.for("react.client.reference");
  function Y(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === k ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case ft:
        return "Fragment";
      case Ot:
        return "Profiler";
      case _t:
        return "StrictMode";
      case B:
        return "Suspense";
      case L:
        return "SuspenseList";
      case Jt:
        return "Activity";
      case x:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case R:
          return "Portal";
        case j:
          return t.displayName || "Context";
        case Bt:
          return (t._context.displayName || "Context") + ".Consumer";
        case D:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case I:
          return e = t.displayName || null, e !== null ? e : Y(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return Y(t(e));
          } catch {
          }
      }
    return null;
  }
  var at = Array.isArray, X = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tt = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ie = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Qt = -1;
  function It(t) {
    return { current: t };
  }
  function te(t) {
    0 > Qt || (t.current = Re[Qt], Re[Qt] = null, Qt--);
  }
  function Lt(t, e) {
    Qt++, Re[Qt] = t.current, t.current = e;
  }
  var G = It(null), et = It(null), yt = It(null), Wt = It(null);
  function we(t, e) {
    switch (Lt(yt, e), Lt(et, t), Lt(G, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? $m(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = $m(e), t = Fm(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    te(G), Lt(G, t);
  }
  function se() {
    te(G), te(et), te(yt);
  }
  function Ta(t) {
    var e = t.memoizedState;
    e !== null && (_n._currentValue = e.memoizedState, Lt(Wt, t)), e = G.current;
    var a = Fm(e, t.type);
    e !== a && (Lt(et, t), Lt(G, a));
  }
  function qa(t) {
    et.current === t && (te(G), te(et)), Wt.current === t && (te(Wt), _n._currentValue = ie);
  }
  var aa, vo;
  function Ga(t) {
    if (aa === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        aa = e && e[1] || "", vo = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + aa + t + vo;
  }
  var ds = !1;
  function ms(t, e) {
    if (!t || ds) return "";
    ds = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (K) {
                  var E = K;
                }
                Reflect.construct(t, [], U);
              } else {
                try {
                  U.call();
                } catch (K) {
                  E = K;
                }
                U = !1;
                try {
                  var M = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), U = !0, new t();
                } finally {
                  U && (M !== void 0 ? Object.defineProperty(t.prototype, "props", M) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                E = K;
              }
              (U = t()) && typeof U.catch == "function" && U.catch(function() {
              });
            }
          } catch (K) {
            if (K && E && typeof K.stack == "string")
              return [K.stack, E.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = l.DetermineComponentFrameRoot(), u = i[0], f = i[1];
      if (u && f) {
        var m = u.split(`
`), N = f.split(`
`);
        for (n = l = 0; l < m.length && !m[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < N.length && !N[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === m.length || n === N.length)
          for (l = m.length - 1, n = N.length - 1; 1 <= l && 0 <= n && m[l] !== N[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (m[l] !== N[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || m[l] !== N[n]) {
                  var O = `
` + m[l].replace(" at new ", " at ");
                  return t.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", t.displayName)), O;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      ds = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? Ga(a) : "";
  }
  function zh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ga(t.type);
      case 16:
        return Ga("Lazy");
      case 13:
        return t.child !== e && e !== null ? Ga("Suspense Fallback") : Ga("Suspense");
      case 19:
        return Ga("SuspenseList");
      case 0:
      case 15:
        return ms(t.type, !1);
      case 11:
        return ms(t.type.render, !1);
      case 1:
        return ms(t.type, !0);
      case 31:
        return Ga("Activity");
      case 30:
        return Ga("ViewTransition");
      default:
        return "";
    }
  }
  function yo(t) {
    try {
      var e = "", a = null;
      do
        e += zh(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var ps = Object.prototype.hasOwnProperty, hs = r.unstable_scheduleCallback, vs = r.unstable_cancelCallback, _h = r.unstable_shouldYield, Mh = r.unstable_requestPaint, ke = r.unstable_now, Oh = r.unstable_getCurrentPriorityLevel, go = r.unstable_ImmediatePriority, bo = r.unstable_UserBlockingPriority, Ri = r.unstable_NormalPriority, Dh = r.unstable_LowPriority, xo = r.unstable_IdlePriority, jh = r.log, Rh = r.unstable_setDisableYieldValue, Hn = null, Ue = null;
  function Ya(t) {
    if (typeof jh == "function" && Rh(t), Ue && typeof Ue.setStrictMode == "function")
      try {
        Ue.setStrictMode(Hn, t);
      } catch {
      }
  }
  var He = Math.clz32 ? Math.clz32 : Uh, wh = Math.log, kh = Math.LN2;
  function Uh(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (wh(t) / kh | 0) | 0;
  }
  var wi = 256, ki = 262144, Ui = 4194304;
  function vl(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function Hi(t, e, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var n = 0, i = t.suspendedLanes, u = t.pingedLanes;
    t = t.warmLanes;
    var f = l & 134217727;
    return f !== 0 ? (l = f & ~i, l !== 0 ? n = vl(l) : (u &= f, u !== 0 ? n = vl(u) : a || (a = f & ~t, a !== 0 && (n = vl(a))))) : (f = l & ~i, f !== 0 ? n = vl(f) : u !== 0 ? n = vl(u) : a || (a = l & ~t, a !== 0 && (n = vl(a)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, a = e & -e, i >= a || i === 32 && (a & 4194048) !== 0) ? e : n;
  }
  function Bn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function So(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var l = 31 - He(a), n = 1 << l;
        e |= t[l], a &= ~n;
      }
    return e;
  }
  function Hh(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function Eo() {
    var t = Ui;
    return Ui <<= 1, (Ui & 62914560) === 0 && (Ui = 4194304), t;
  }
  function ys(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function Ln(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Bh(t, e, a, l, n, i) {
    var u = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var f = t.entanglements, m = t.expirationTimes, N = t.hiddenUpdates;
    for (a = u & ~a; 0 < a; ) {
      var O = 31 - He(a), U = 1 << O;
      f[O] = 0, m[O] = -1;
      var E = N[O];
      if (E !== null)
        for (N[O] = null, O = 0; O < E.length; O++) {
          var M = E[O];
          M !== null && (M.lane &= -536870913);
        }
      a &= ~U;
    }
    l !== 0 && To(t, l, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(u & ~e));
  }
  function To(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - He(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function Co(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var l = 31 - He(a), n = 1 << l;
      n & e | t[l] & e && (t[l] |= e), a &= ~n;
    }
  }
  function No(t, e) {
    var a = e & -e;
    return a = (a & 42) !== 0 ? 1 : gs(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
  }
  function gs(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function bs(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ao() {
    var t = tt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : wp(t.type));
  }
  function zo(t, e) {
    var a = tt.p;
    try {
      return tt.p = t, e();
    } finally {
      tt.p = a;
    }
  }
  var Ca = Math.random().toString(36).slice(2), de = "__reactFiber$" + Ca, ze = "__reactProps$" + Ca, Gl = "__reactContainer$" + Ca, _o = "__reactEvents$" + Ca, Lh = "__reactListeners$" + Ca, qh = "__reactHandles$" + Ca, Mo = "__reactResources$" + Ca, qn = "__reactMarker$" + Ca, Bi = "__reactLoad$" + Ca;
  function Li(t) {
    delete t[de], delete t[ze], delete t[Lh], delete t[qh];
  }
  function yl(t) {
    var e;
    if (e = t[de]) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[Gl] || a[de]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = pp(t); t !== null; ) {
            if (a = t[de]) return a;
            t = pp(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function Yl(t) {
    if (t = t[de] || t[Gl]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Gn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Vl(t) {
    var e = t[Mo];
    return e || (e = t[Mo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ce(t) {
    t[qn] = !0;
  }
  function Oo(t) {
    t[Bi] = void 0;
  }
  var Do = /* @__PURE__ */ new Set(), jo = {};
  function gl(t, e) {
    Xl(t, e), Xl(t + "Capture", e);
  }
  function Xl(t, e) {
    for (jo[t] = e, t = 0; t < e.length; t++)
      Do.add(e[t]);
  }
  var Gh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ro = {}, wo = {};
  function Yh(t) {
    return ps.call(wo, t) ? !0 : ps.call(Ro, t) ? !1 : Gh.test(t) ? wo[t] = !0 : (Ro[t] = !0, !1);
  }
  var Dt = !1;
  function ko() {
    var t = Dt;
    return Dt = !1, t;
  }
  function qi(t, e, a) {
    if (Yh(e))
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, a);
      }
  }
  function Gi(t, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, a);
    }
  }
  function Na(t, e, a, l) {
    if (l === null) t.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(e, a, l);
    }
  }
  function Be(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Uo(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Vh(t, e, a) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, i = l.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(u) {
          a = "" + u, i.call(this, u);
        }
      }), Object.defineProperty(t, e, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(u) {
          a = "" + u;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function xs(t) {
    if (!t._valueTracker) {
      var e = Uo(t) ? "checked" : "value";
      t._valueTracker = Vh(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Ho(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(), l = "";
    return t && (l = Uo(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1;
  }
  var Xh = /[\n"\\]/g;
  function Ze(t) {
    return t.replace(
      Xh,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ss(t, e, a, l, n, i, u, f) {
    t.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? t.type = u : t.removeAttribute("type"), e != null ? u === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Be(e)) : t.value !== "" + Be(e) && (t.value = "" + Be(e)) : u !== "submit" && u !== "reset" || t.removeAttribute("value"), e != null ? u === "number" && t.value == e ? Es(t, Be(t.value)) : Es(t, Be(e)) : a != null ? Es(t, Be(a)) : l != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Be(f) : t.removeAttribute("name");
  }
  function Bo(t, e, a, l, n, i, u, f) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || a != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        xs(t);
        return;
      }
      a = a != null ? "" + Be(a) : "", e = e != null ? "" + Be(e) : a, f || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = f ? t.checked : !!l, t.defaultChecked = !!l, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.name = u), xs(t);
  }
  function Es(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ql(t, e, a, l) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < a.length; n++)
        e["$" + a[n]] = !0;
      for (a = 0; a < t.length; a++)
        n = e.hasOwnProperty("$" + t[a].value), t[a].selected !== n && (t[a].selected = n), n && l && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + Be(a), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === a) {
          t[n].selected = !0, l && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Lo(t, e, a) {
    if (e != null && (e = "" + Be(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + Be(a) : "";
  }
  function qo(t, e, a, l) {
    if (e == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (at(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), e = a;
    }
    a = Be(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), xs(t);
  }
  function Zl(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Qh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Go(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || Qh.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function Yo(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", Dt = !0);
      for (var n in e)
        l = e[n], e.hasOwnProperty(n) && a[n] !== l && (Go(t, n, l), Dt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Go(t, i, e[i]);
  }
  function Ts(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Zh = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Kh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Yi(t) {
    return Kh.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function oa() {
  }
  var Cs = null;
  function Ns(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Kl = null, Jl = null;
  function Vo(t) {
    var e = Yl(t);
    if (e && (t = e.stateNode)) {
      var a = t[ze] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Ss(
            t,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), e = a.name, a.type === "radio" && e != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Ze(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < a.length; e++) {
              var l = a[e];
              if (l !== t && l.form === t.form) {
                var n = l[ze] || null;
                if (!n) throw Error(o(90));
                Ss(
                  l,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < a.length; e++)
              l = a[e], l.form === t.form && Ho(l);
          }
          break t;
        case "textarea":
          Lo(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && Ql(t, !!a.multiple, e, !1);
      }
    }
  }
  var As = !1;
  function Xo(t, e, a) {
    if (As) return t(e, a);
    As = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (As = !1, (Kl !== null || Jl !== null) && (Yu(), Kl && (e = Kl, t = Jl, Jl = Kl = null, Vo(e), t)))
        for (e = 0; e < t.length; e++) Vo(t[e]);
    }
  }
  function Yn(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[ze] || null;
    if (l === null) return null;
    a = l[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, e, typeof a)
      );
    return a;
  }
  var Aa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), zs = !1;
  if (Aa)
    try {
      var Vn = {};
      Object.defineProperty(Vn, "passive", {
        get: function() {
          zs = !0;
        }
      }), window.addEventListener("test", Vn, Vn), window.removeEventListener("test", Vn, Vn);
    } catch {
      zs = !1;
    }
  var Va = null, _s = null, Vi = null;
  function Qo() {
    if (Vi) return Vi;
    var t, e = _s, a = e.length, l, n = "value" in Va ? Va.value : Va.textContent, i = n.length;
    for (t = 0; t < a && e[t] === n[t]; t++) ;
    var u = a - t;
    for (l = 1; l <= u && e[a - l] === n[i - l]; l++) ;
    return Vi = n.slice(t, 1 < l ? 1 - l : void 0);
  }
  function Xi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Qi() {
    return !0;
  }
  function Zo() {
    return !1;
  }
  function Ee(t) {
    function e(a, l, n, i, u) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (a = t[f], this[f] = a ? a(i) : i[f]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Qi : Zo, this.isPropagationStopped = Zo, this;
    }
    return V(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Qi);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Qi);
      },
      persist: function() {
      },
      isPersistent: Qi
    }), e;
  }
  var Xa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Zi = Ee(Xa), Xn = V({}, Xa, { view: 0, detail: 0 }), Jh = Ee(Xn), Ms, Os, Qn, Ki = V({}, Xn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: js,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Qn && (Qn && t.type === "mousemove" ? (Ms = t.screenX - Qn.screenX, Os = t.screenY - Qn.screenY) : Os = Ms = 0, Qn = t), Ms);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Os;
    }
  }), Ko = Ee(Ki), Ih = V({}, Ki, { dataTransfer: 0 }), $h = Ee(Ih), Fh = V({}, Xn, { relatedTarget: 0 }), Ds = Ee(Fh), Wh = V({}, Xa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ph = Ee(Wh), tv = V({}, Xa, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), ev = Ee(tv), av = V({}, Xa, { data: 0 }), Jo = Ee(av), lv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, nv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, iv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function uv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = iv[t]) ? !!e[t] : !1;
  }
  function js() {
    return uv;
  }
  var sv = V({}, Xn, {
    key: function(t) {
      if (t.key) {
        var e = lv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Xi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? nv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: js,
    charCode: function(t) {
      return t.type === "keypress" ? Xi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Xi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), cv = Ee(sv), rv = V({}, Ki, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Io = Ee(rv), ov = V({}, Xa, { submitter: 0 }), fv = Ee(ov), dv = V({}, Xn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: js
  }), mv = Ee(dv), pv = V({}, Xa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), hv = Ee(pv), vv = V({}, Ki, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), yv = Ee(vv), gv = V({}, Xa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), bv = Ee(gv), xv = [9, 13, 27, 32], Rs = Aa && "CompositionEvent" in window, Zn = null;
  Aa && "documentMode" in document && (Zn = document.documentMode);
  var Sv = Aa && "TextEvent" in window && !Zn, $o = Aa && (!Rs || Zn && 8 < Zn && 11 >= Zn), Fo = " ", Wo = !1;
  function Po(t, e) {
    switch (t) {
      case "keyup":
        return xv.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function tf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Il = !1;
  function Ev(t, e) {
    switch (t) {
      case "compositionend":
        return tf(e);
      case "keypress":
        return e.which !== 32 ? null : (Wo = !0, Fo);
      case "textInput":
        return t = e.data, t === Fo && Wo ? null : t;
      default:
        return null;
    }
  }
  function Tv(t, e) {
    if (Il)
      return t === "compositionend" || !Rs && Po(t, e) ? (t = Qo(), Vi = _s = Va = null, Il = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return $o && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Cv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function ef(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Cv[t.type] : e === "textarea";
  }
  function af(t, e, a, l) {
    Kl ? Jl ? Jl.push(l) : Jl = [l] : Kl = l, e = Ju(e, "onChange"), 0 < e.length && (a = new Zi(
      "onChange",
      "change",
      null,
      a,
      l
    ), t.push({ event: a, listeners: e }));
  }
  var Kn = null, Jn = null;
  function Nv(t) {
    Xm(t, 0);
  }
  function Ji(t) {
    var e = Gn(t);
    if (Ho(e)) return t;
  }
  function lf(t, e) {
    if (t === "change") return e;
  }
  var nf = !1;
  if (Aa) {
    var ws;
    if (Aa) {
      var ks = "oninput" in document;
      if (!ks) {
        var uf = document.createElement("div");
        uf.setAttribute("oninput", "return;"), ks = typeof uf.oninput == "function";
      }
      ws = ks;
    } else ws = !1;
    nf = ws && (!document.documentMode || 9 < document.documentMode);
  }
  function sf() {
    Kn && (Kn.detachEvent("onpropertychange", cf), Jn = Kn = null);
  }
  function cf(t) {
    if (t.propertyName === "value" && Ji(Jn)) {
      var e = [];
      af(
        e,
        Jn,
        t,
        Ns(t)
      ), Xo(Nv, e);
    }
  }
  function Av(t, e, a) {
    t === "focusin" ? (sf(), Kn = e, Jn = a, Kn.attachEvent("onpropertychange", cf)) : t === "focusout" && sf();
  }
  function zv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ji(Jn);
  }
  function _v(t, e) {
    if (t === "click") return Ji(e);
  }
  function Mv(t, e) {
    if (t === "input" || t === "change")
      return Ji(e);
  }
  function Ov(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Le = typeof Object.is == "function" ? Object.is : Ov;
  function In(t, e) {
    if (Le(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var a = Object.keys(t), l = Object.keys(e);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!ps.call(e, n) || !Le(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Us(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function rf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function of(t, e) {
    var a = rf(t);
    t = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = t + a.textContent.length, t <= e && l >= e)
          return { node: a, offset: e - t };
        t = l;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = rf(a);
    }
  }
  function ff(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? ff(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function df(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Us(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = Us(t.document);
    }
    return e;
  }
  function Hs(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Dv = Aa && "documentMode" in document && 11 >= document.documentMode, $l = null, Bs = null, $n = null, Ls = !1;
  function mf(t, e, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ls || $l == null || $l !== Us(l) || (l = $l, "selectionStart" in l && Hs(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), $n && In($n, l) || ($n = l, l = Ju(Bs, "onSelect"), 0 < l.length && (e = new Zi(
      "onSelect",
      "select",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }), e.target = $l)));
  }
  function bl(t, e) {
    var a = {};
    return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
  }
  var Fl = {
    animationend: bl("Animation", "AnimationEnd"),
    animationiteration: bl("Animation", "AnimationIteration"),
    animationstart: bl("Animation", "AnimationStart"),
    transitionrun: bl("Transition", "TransitionRun"),
    transitionstart: bl("Transition", "TransitionStart"),
    transitioncancel: bl("Transition", "TransitionCancel"),
    transitionend: bl("Transition", "TransitionEnd")
  }, qs = {}, pf = {};
  Aa && (pf = document.createElement("div").style, "AnimationEvent" in window || (delete Fl.animationend.animation, delete Fl.animationiteration.animation, delete Fl.animationstart.animation), "TransitionEvent" in window || delete Fl.transitionend.transition);
  function xl(t) {
    if (qs[t]) return qs[t];
    if (!Fl[t]) return t;
    var e = Fl[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in pf)
        return qs[t] = e[a];
    return t;
  }
  var hf = xl("animationend"), vf = xl("animationiteration"), yf = xl("animationstart"), jv = xl("transitionrun"), Rv = xl("transitionstart"), wv = xl("transitioncancel"), gf = xl("transitionend"), bf = /* @__PURE__ */ new Map(), Gs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Gs.push("scrollEnd");
  function la(t, e) {
    bf.set(t, e), gl(e, [t]);
  }
  var kv = 0;
  function za(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = sa.identifierPrefix;
    var a = kv++;
    return t = "_" + t + "t_" + a.toString(32) + "_", e.autoName = t;
  }
  function xf(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, a = gn;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = t[a[l]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function _a(t, e) {
    return t = xf(t), e = xf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ii = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ke = [], Wl = 0, Ys = 0;
  function $i() {
    for (var t = Wl, e = Ys = Wl = 0; e < t; ) {
      var a = Ke[e];
      Ke[e++] = null;
      var l = Ke[e];
      Ke[e++] = null;
      var n = Ke[e];
      Ke[e++] = null;
      var i = Ke[e];
      if (Ke[e++] = null, l !== null && n !== null) {
        var u = l.pending;
        u === null ? n.next = n : (n.next = u.next, u.next = n), l.pending = n;
      }
      i !== 0 && Sf(a, n, i);
    }
  }
  function Fi(t, e, a, l) {
    Ke[Wl++] = t, Ke[Wl++] = e, Ke[Wl++] = a, Ke[Wl++] = l, Ys |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function Vs(t, e, a, l) {
    return Fi(t, e, a, l), Wi(t);
  }
  function Sl(t, e) {
    return Fi(t, null, null, e), Wi(t);
  }
  function Sf(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= a, l = i.alternate, l !== null && (l.childLanes |= a), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - He(a), t = i.hiddenUpdates, l = t[n], l === null ? t[n] = [e] : l.push(e), e.lane = a | 536870912), i) : null;
  }
  function Wi(t) {
    if (50 < bi)
      throw bi = 0, Gu = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Pl = {};
  function Uv(t, e, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function _e(t, e, a, l) {
    return new Uv(t, e, a, l);
  }
  function Xs(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Ma(t, e) {
    var a = t.alternate;
    return a === null ? (a = _e(
      t.tag,
      e,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 1206910976, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function Ef(t, e) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Pi(t, e, a, l, n, i) {
    var u = 0;
    if (l = t, typeof l == "function") Xs(l) && (u = 1);
    else if (typeof l == "string")
      u = oy(
        t,
        a,
        G.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case Jt:
          return t = _e(31, a, e, n), t.elementType = Jt, t.lanes = i, t;
        case ft:
          return El(a.children, n, i, e);
        case _t:
          u = 8, n |= 24;
          break;
        case Ot:
          return t = _e(12, a, e, n | 2), t.elementType = Ot, t.lanes = i, t;
        case B:
          return t = _e(13, a, e, n), t.elementType = B, t.lanes = i, t;
        case L:
          return t = _e(19, a, e, n), t.elementType = L, t.lanes = i, t;
        case Ae:
        case x:
          return t = n | 32, t = _e(30, a, e, t), t.elementType = x, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case j:
                u = 10;
                break t;
              case Bt:
                u = 9;
                break t;
              case D:
                u = 11;
                break t;
              case I:
                u = 14;
                break t;
              case ht:
                u = 16, l = null;
                break t;
            }
          u = 29, a = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return e = _e(u, a, e, n), e.elementType = t, e.type = l, e.lanes = i, e;
  }
  function El(t, e, a, l) {
    return t = _e(7, t, l, e), t.lanes = a, t;
  }
  function Qs(t, e, a) {
    return t = _e(6, t, null, e), t.lanes = a, t;
  }
  function Tf(t) {
    var e = _e(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Zs(t, e, a) {
    return e = _e(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = a, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var Cf = /* @__PURE__ */ new WeakMap();
  function Je(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = Cf.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: yo(e)
      }, Cf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: yo(e)
    };
  }
  var tn = [], en = 0, tu = null, Fn = 0, Ie = [], $e = 0, Qa = null, fa = 1, da = "";
  function Oa(t, e) {
    tn[en++] = Fn, tn[en++] = tu, tu = t, Fn = e;
  }
  function Nf(t, e, a) {
    Ie[$e++] = fa, Ie[$e++] = da, Ie[$e++] = Qa, Qa = t;
    var l = fa;
    t = da;
    var n = 32 - He(l) - 1;
    l &= ~(1 << n), a += 1;
    var i = 32 - He(e) + n;
    if (30 < i) {
      var u = n - n % 5;
      i = (l & (1 << u) - 1).toString(32), l >>= u, n -= u, fa = 1 << 32 - He(e) + n | a << n | l, da = i + t;
    } else
      fa = 1 << i | a << n | l, da = t;
  }
  function eu(t) {
    t.return !== null && (Oa(t, 1), Nf(t, 1, 0));
  }
  function Ks(t) {
    for (; t === tu; )
      tu = tn[--en], tn[en] = null, Fn = tn[--en], tn[en] = null;
    for (; t === Qa; )
      Qa = Ie[--$e], Ie[$e] = null, da = Ie[--$e], Ie[$e] = null, fa = Ie[--$e], Ie[$e] = null;
  }
  function Af(t, e) {
    Ie[$e++] = fa, Ie[$e++] = da, Ie[$e++] = Qa, fa = e.id, da = e.overflow, Qa = t;
  }
  var re = null, Yt = null, St = !1, Za = null, Fe = !1, Js = Error(o(519));
  function Ka(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Wn(Je(e, t)), Js;
  }
  function zf(t) {
    var e = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (e[de] = t, e[ze] = l, a) {
      case "dialog":
        Tt("cancel", e), Tt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Tt("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Si.length; a++)
          Tt(Si[a], e);
        break;
      case "source":
        Tt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Tt("error", e), Tt("load", e);
        break;
      case "details":
        Tt("toggle", e);
        break;
      case "input":
        Tt("invalid", e), Bo(
          e,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Tt("invalid", e);
        break;
      case "textarea":
        Tt("invalid", e), qo(e, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || Jm(e.textContent, a) ? (l.popover != null && (Tt("beforetoggle", e), Tt("toggle", e)), l.onScroll != null && Tt("scroll", e), l.onScrollEnd != null && Tt("scrollend", e), l.onClick != null && (e.onclick = oa), e = !0) : e = !1, e || Ka(t, !0);
  }
  function au(t) {
    for (re = t.return; re; )
      switch (re.tag) {
        case 5:
        case 31:
        case 13:
          Fe = !1;
          return;
        case 27:
        case 3:
          Fe = !0;
          return;
        default:
          re = re.return;
      }
  }
  function an(t) {
    if (t !== re) return !1;
    if (!St) return au(t), St = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || Cr(t.type, t.memoizedProps)), a = !a), a && Yt && Ka(t), au(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Yt = mp(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Yt = mp(t);
    } else
      e === 27 ? (e = Yt, rl(t.type) ? (t = Rr, Rr = null, Yt = t) : Yt = e) : Yt = re ? Pe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Tl() {
    Yt = re = null, St = !1;
  }
  function Is() {
    var t = Za;
    return t !== null && (De === null ? De = t : De.push.apply(
      De,
      t
    ), Za = null), t;
  }
  function Wn(t) {
    Za === null ? Za = [t] : Za.push(t);
  }
  var $s = It(null), Cl = null, Da = null;
  function Ja(t, e, a) {
    Lt($s, e._currentValue), e._currentValue = a;
  }
  function ja(t) {
    t._currentValue = $s.current, te($s);
  }
  function lu(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function Fs(t, e, a, l) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var u = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var f = i;
          i = n;
          for (var m = 0; m < e.length; m++)
            if (f.context === e[m]) {
              i.lanes |= a, f = i.alternate, f !== null && (f.lanes |= a), lu(
                i.return,
                a,
                t
              ), l || (u = null);
              break t;
            }
          i = f.next;
        }
      } else if (n.tag === 18) {
        if (u = n.return, u === null) throw Error(o(341));
        u.lanes |= a, i = u.alternate, i !== null && (i.lanes |= a), lu(u, a, t), u = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= a, u = n.alternate, u !== null && (u.lanes |= a), lu(
          n.return,
          a,
          t
        ), u = n.child, u = u !== null ? u.sibling : null) : u = n.child;
      if (u !== null) u.return = n;
      else
        for (u = n; u !== null; ) {
          if (u === t) {
            u = null;
            break;
          }
          if (n = u.sibling, n !== null) {
            n.return = u.return, u = n;
            break;
          }
          u = u.return;
        }
      n = u;
    }
  }
  function Nl(t, e, a, l) {
    t = null;
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var u = n.alternate;
        if (u === null) throw Error(o(387));
        if (u = u.memoizedProps, u !== null) {
          var f = n.type;
          Le(n.pendingProps.value, u.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (n === Wt.current) {
        if (u = n.alternate, u === null) throw Error(o(387));
        u.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(_n) : t = [_n]);
      }
      n = n.return;
    }
    return t !== null && Fs(
      e,
      t,
      a,
      l
    ), e.flags |= 262144, t !== null;
  }
  function nu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Le(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Al(t) {
    Cl = t, Da = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function me(t) {
    return _f(Cl, t);
  }
  function iu(t, e) {
    return Cl === null && Al(t), _f(t, e);
  }
  function _f(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, Da === null) {
      if (t === null) throw Error(o(308));
      Da = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Da = Da.next = e;
    return a;
  }
  var Hv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(a) {
        return a();
      });
    };
  }, Bv = r.unstable_scheduleCallback, Lv = r.unstable_NormalPriority, ee = {
    $$typeof: j,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ws() {
    return {
      controller: new Hv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Pn(t) {
    t.refCount--, t.refCount === 0 && Bv(Lv, function() {
      t.controller.abort();
    });
  }
  function Mf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (a === null && (a = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var ti = null;
  function qv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var ei = null, Ps = 0, zl = 0, ln = null;
  function Gv(t, e) {
    if (ei === null) {
      var a = ei = [];
      Ps = 0, zl = hr(), ln = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Ps++, e.then(Of, Of), e;
  }
  function Of() {
    if (--Ps === 0 && (ti = null, ei !== null)) {
      ln !== null && (ln.status = "fulfilled");
      var t = ei;
      ei = null, zl = 0, ln = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Yv(t, e) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        a.push(n);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = e;
        for (var n = 0; n < a.length; n++) (0, a[n])(e);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++)
          (0, a[n])(void 0);
      }
    ), l;
  }
  var Df = X.S;
  X.S = function(t, e) {
    if (Tm = ke(), typeof e == "object" && e !== null && typeof e.then == "function" && Gv(t, e), ti !== null)
      for (var a = En; a !== null; )
        Mf(a, ti), a = a.next;
    if (a = t.types, a !== null) {
      for (var l = En; l !== null; )
        Mf(l, a), l = l.next;
      if (zl !== 0) {
        l = ti, l === null && (l = ti = []);
        for (var n = 0; n < a.length; n++) {
          var i = a[n];
          l.indexOf(i) === -1 && l.push(i);
        }
      }
    }
    Df !== null && Df(t, e);
  };
  var _l = It(null);
  function tc() {
    var t = _l.current;
    return t !== null ? t : Gt.pooledCache;
  }
  function uu(t, e) {
    e === null ? Lt(_l, _l.current) : Lt(_l, e.pool);
  }
  function jf() {
    var t = tc();
    return t === null ? null : { parent: ee._currentValue, pool: t };
  }
  var nn = Error(o(460)), ec = Error(o(474)), su = Error(o(542)), cu = { then: function() {
  } };
  function Rf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function wf(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(oa, oa), e = a), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Uf(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(oa, oa);
        else {
          if (t = Gt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(l) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Uf(t), t;
        }
        throw Ol = e, nn;
    }
  }
  function Ml(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ol = a, nn) : a;
    }
  }
  var Ol = null;
  function kf() {
    if (Ol === null) throw Error(o(459));
    var t = Ol;
    return Ol = null, t;
  }
  function Uf(t) {
    if (t === nn || t === su)
      throw Error(o(483));
  }
  var un = null, ai = 0;
  function ru(t) {
    var e = ai;
    return ai += 1, un === null && (un = []), wf(un, t, e);
  }
  function Ia(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function ou(t, e) {
    throw e.$$typeof === J ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Hf(t) {
    function e(C, b) {
      if (t) {
        var z = C.deletions;
        z === null ? (C.deletions = [b], C.flags |= 16) : z.push(b);
      }
    }
    function a(C, b) {
      if (!t) return null;
      for (; b !== null; )
        e(C, b), b = b.sibling;
      return null;
    }
    function l(C) {
      for (var b = /* @__PURE__ */ new Map(); C !== null; )
        C.key === null ? b.set(C.index, C) : b.set(C.key, C), C = C.sibling;
      return b;
    }
    function n(C, b) {
      return C = Ma(C, b), C.index = 0, C.sibling = null, C;
    }
    function i(C, b, z) {
      return C.index = z, t ? (z = C.alternate, z !== null ? (z = z.index, z < b ? (C.flags |= 2, b) : z) : (C.flags |= 134217730, b)) : (C.flags |= 1048576, b);
    }
    function u(C) {
      return t && C.alternate === null && (C.flags |= 134217730), C;
    }
    function f(C, b, z, w) {
      return b === null || b.tag !== 6 ? (b = Qs(z, C.mode, w), b.return = C, b) : (b = n(b, z), b.return = C, b);
    }
    function m(C, b, z, w) {
      var P = z.type;
      return P === ft ? (C = O(
        C,
        b,
        z.props.children,
        w,
        z.key
      ), Ia(C, z), C) : b !== null && (b.elementType === P || typeof P == "object" && P !== null && P.$$typeof === ht && Ml(P) === b.type) ? (b = n(b, z.props), Ia(b, z), b.return = C, b) : (b = Pi(
        z.type,
        z.key,
        z.props,
        null,
        C.mode,
        w
      ), Ia(b, z), b.return = C, b);
    }
    function N(C, b, z, w) {
      return b === null || b.tag !== 4 || b.stateNode.containerInfo !== z.containerInfo || b.stateNode.implementation !== z.implementation ? (b = Zs(z, C.mode, w), b.return = C, b) : (b = n(b, z.children || []), b.return = C, b);
    }
    function O(C, b, z, w, P) {
      return b === null || b.tag !== 7 ? (b = El(
        z,
        C.mode,
        w,
        P
      ), b.return = C, b) : (b = n(b, z), b.return = C, b);
    }
    function U(C, b, z) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return b = Qs(
          "" + b,
          C.mode,
          z
        ), b.return = C, b;
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case it:
            return z = Pi(
              b.type,
              b.key,
              b.props,
              null,
              C.mode,
              z
            ), Ia(z, b), z.return = C, z;
          case R:
            return b = Zs(
              b,
              C.mode,
              z
            ), b.return = C, b;
          case ht:
            return b = Ml(b), U(C, b, z);
        }
        if (at(b) || st(b))
          return b = El(
            b,
            C.mode,
            z,
            null
          ), b.return = C, b;
        if (typeof b.then == "function")
          return U(C, ru(b), z);
        if (b.$$typeof === j)
          return U(
            C,
            iu(C, b),
            z
          );
        ou(C, b);
      }
      return null;
    }
    function E(C, b, z, w) {
      var P = b !== null ? b.key : null;
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return P !== null ? null : f(C, b, "" + z, w);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case it:
            return z.key === P ? m(C, b, z, w) : null;
          case R:
            return z.key === P ? N(C, b, z, w) : null;
          case ht:
            return z = Ml(z), E(C, b, z, w);
        }
        if (at(z) || st(z))
          return P !== null ? null : O(C, b, z, w, null);
        if (typeof z.then == "function")
          return E(
            C,
            b,
            ru(z),
            w
          );
        if (z.$$typeof === j)
          return E(
            C,
            b,
            iu(C, z),
            w
          );
        ou(C, z);
      }
      return null;
    }
    function M(C, b, z, w, P) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return C = C.get(z) || null, f(b, C, "" + w, P);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case it:
            return C = C.get(
              w.key === null ? z : w.key
            ) || null, m(b, C, w, P);
          case R:
            return C = C.get(
              w.key === null ? z : w.key
            ) || null, N(b, C, w, P);
          case ht:
            return w = Ml(w), M(
              C,
              b,
              z,
              w,
              P
            );
        }
        if (at(w) || st(w))
          return C = C.get(z) || null, O(b, C, w, P, null);
        if (typeof w.then == "function")
          return M(
            C,
            b,
            z,
            ru(w),
            P
          );
        if (w.$$typeof === j)
          return M(
            C,
            b,
            z,
            iu(b, w),
            P
          );
        ou(b, w);
      }
      return null;
    }
    function K(C, b, z, w) {
      for (var P = null, Nt = null, rt = b, pt = b = 0, ne = null; rt !== null && pt < z.length; pt++) {
        rt.index > pt ? (ne = rt, rt = null) : ne = rt.sibling;
        var Mt = E(
          C,
          rt,
          z[pt],
          w
        );
        if (Mt === null) {
          rt === null && (rt = ne);
          break;
        }
        t && rt && Mt.alternate === null && e(C, rt), b = i(Mt, b, pt), Nt === null ? P = Mt : Nt.sibling = Mt, Nt = Mt, rt = ne;
      }
      if (pt === z.length)
        return a(C, rt), St && Oa(C, pt), P;
      if (rt === null) {
        for (; pt < z.length; pt++)
          rt = U(C, z[pt], w), rt !== null && (b = i(
            rt,
            b,
            pt
          ), Nt === null ? P = rt : Nt.sibling = rt, Nt = rt);
        return St && Oa(C, pt), P;
      }
      for (rt = l(rt); pt < z.length; pt++)
        ne = M(
          rt,
          C,
          pt,
          z[pt],
          w
        ), ne !== null && (t && (Mt = ne.alternate, Mt !== null && rt.delete(Mt.key === null ? pt : Mt.key)), b = i(
          ne,
          b,
          pt
        ), Nt === null ? P = ne : Nt.sibling = ne, Nt = ne);
      return t && rt.forEach(function(pl) {
        return e(C, pl);
      }), St && Oa(C, pt), P;
    }
    function lt(C, b, z, w) {
      if (z == null) throw Error(o(151));
      for (var P = null, Nt = null, rt = b, pt = b = 0, ne = null, Mt = z.next(); rt !== null && !Mt.done; pt++, Mt = z.next()) {
        rt.index > pt ? (ne = rt, rt = null) : ne = rt.sibling;
        var pl = E(C, rt, Mt.value, w);
        if (pl === null) {
          rt === null && (rt = ne);
          break;
        }
        t && rt && pl.alternate === null && e(C, rt), b = i(pl, b, pt), Nt === null ? P = pl : Nt.sibling = pl, Nt = pl, rt = ne;
      }
      if (Mt.done)
        return a(C, rt), St && Oa(C, pt), P;
      if (rt === null) {
        for (; !Mt.done; pt++, Mt = z.next())
          Mt = U(C, Mt.value, w), Mt !== null && (b = i(Mt, b, pt), Nt === null ? P = Mt : Nt.sibling = Mt, Nt = Mt);
        return St && Oa(C, pt), P;
      }
      for (rt = l(rt); !Mt.done; pt++, Mt = z.next())
        Mt = M(rt, C, pt, Mt.value, w), Mt !== null && (t && (ne = Mt.alternate, ne !== null && rt.delete(
          ne.key === null ? pt : ne.key
        )), b = i(Mt, b, pt), Nt === null ? P = Mt : Nt.sibling = Mt, Nt = Mt);
      return t && rt.forEach(function(Ey) {
        return e(C, Ey);
      }), St && Oa(C, pt), P;
    }
    function xt(C, b, z, w) {
      if (typeof z == "object" && z !== null && z.type === ft && z.key === null && z.props.ref === void 0 && (z = z.props.children), typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case it:
            t: {
              for (var P = z.key; b !== null; ) {
                if (b.key === P) {
                  if (P = z.type, P === ft) {
                    if (b.tag === 7) {
                      a(
                        C,
                        b.sibling
                      ), w = n(
                        b,
                        z.props.children
                      ), Ia(w, z), w.return = C, C = w;
                      break t;
                    }
                  } else if (b.elementType === P || typeof P == "object" && P !== null && P.$$typeof === ht && Ml(P) === b.type) {
                    a(
                      C,
                      b.sibling
                    ), w = n(b, z.props), Ia(w, z), w.return = C, C = w;
                    break t;
                  }
                  a(C, b);
                  break;
                } else e(C, b);
                b = b.sibling;
              }
              z.type === ft ? (w = El(
                z.props.children,
                C.mode,
                w,
                z.key
              ), Ia(w, z), w.return = C, C = w) : (w = Pi(
                z.type,
                z.key,
                z.props,
                null,
                C.mode,
                w
              ), Ia(w, z), w.return = C, C = w);
            }
            return u(C);
          case R:
            t: {
              for (P = z.key; b !== null; ) {
                if (b.key === P)
                  if (b.tag === 4 && b.stateNode.containerInfo === z.containerInfo && b.stateNode.implementation === z.implementation) {
                    a(
                      C,
                      b.sibling
                    ), w = n(b, z.children || []), w.return = C, C = w;
                    break t;
                  } else {
                    a(C, b);
                    break;
                  }
                else e(C, b);
                b = b.sibling;
              }
              w = Zs(z, C.mode, w), w.return = C, C = w;
            }
            return u(C);
          case ht:
            return z = Ml(z), xt(
              C,
              b,
              z,
              w
            );
        }
        if (at(z))
          return K(
            C,
            b,
            z,
            w
          );
        if (st(z)) {
          if (P = st(z), typeof P != "function") throw Error(o(150));
          return z = P.call(z), lt(
            C,
            b,
            z,
            w
          );
        }
        if (typeof z.then == "function")
          return xt(
            C,
            b,
            ru(z),
            w
          );
        if (z.$$typeof === j)
          return xt(
            C,
            b,
            iu(C, z),
            w
          );
        ou(C, z);
      }
      return typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint" ? (z = "" + z, b !== null && b.tag === 6 ? (a(C, b.sibling), w = n(b, z), w.return = C, C = w) : (a(C, b), w = Qs(z, C.mode, w), w.return = C, C = w), u(C)) : a(C, b);
    }
    return function(C, b, z, w) {
      try {
        ai = 0;
        var P = xt(
          C,
          b,
          z,
          w
        );
        return un = null, P;
      } catch (rt) {
        if (rt === nn || rt === su) throw rt;
        var Nt = _e(29, rt, null, C.mode);
        return Nt.lanes = w, Nt.return = C, Nt;
      } finally {
      }
    };
  }
  var Dl = Hf(!0), Bf = Hf(!1), $a = !1;
  function ac(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function lc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Fa(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Wa(t, e, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (jt & 2) !== 0) {
      var n = l.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), l.pending = e, e = Wi(t), Sf(t, null, a), e;
    }
    return Fi(t, l, e, a), Wi(t);
  }
  function li(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, Co(t, a);
    }
  }
  function nc(t, e) {
    var a = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, i = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var u = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = u : i = i.next = u, a = a.next;
        } while (a !== null);
        i === null ? n = i = e : i = i.next = e;
      } else n = i = e;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
  }
  var ic = !1;
  function ni() {
    if (ic) {
      var t = ln;
      if (t !== null) throw t;
    }
  }
  function ii(t, e, a, l) {
    ic = !1;
    var n = t.updateQueue;
    $a = !1;
    var i = n.firstBaseUpdate, u = n.lastBaseUpdate, f = n.shared.pending;
    if (f !== null) {
      n.shared.pending = null;
      var m = f, N = m.next;
      m.next = null, u === null ? i = N : u.next = N, u = m;
      var O = t.alternate;
      O !== null && (O = O.updateQueue, f = O.lastBaseUpdate, f !== u && (f === null ? O.firstBaseUpdate = N : f.next = N, O.lastBaseUpdate = m));
    }
    if (i !== null) {
      var U = n.baseState;
      u = 0, O = N = m = null, f = i;
      do {
        var E = f.lane & -536870913, M = E !== f.lane;
        if (M ? (Ct & E) === E : (l & E) === E) {
          E !== 0 && E === zl && (ic = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var K = t, lt = f;
            E = e;
            var xt = a;
            switch (lt.tag) {
              case 1:
                if (K = lt.payload, typeof K == "function") {
                  U = K.call(xt, U, E);
                  break t;
                }
                U = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = lt.payload, E = typeof K == "function" ? K.call(xt, U, E) : K, E == null) break t;
                U = V({}, U, E);
                break t;
              case 2:
                $a = !0;
            }
          }
          E = f.callback, E !== null && (t.flags |= 64, M && (t.flags |= 8192), M = n.callbacks, M === null ? n.callbacks = [E] : M.push(E));
        } else
          M = {
            lane: E,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, O === null ? (N = O = M, m = U) : O = O.next = M, u |= E;
        if (f = f.next, f === null) {
          if (f = n.shared.pending, f === null)
            break;
          M = f, f = M.next, M.next = null, n.lastBaseUpdate = M, n.shared.pending = null;
        }
      } while (!0);
      O === null && (m = U), n.baseState = m, n.firstBaseUpdate = N, n.lastBaseUpdate = O, i === null && (n.shared.lanes = 0), il |= u, t.lanes = u, t.memoizedState = U;
    }
  }
  function Lf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function qf(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        Lf(a[t], e);
  }
  var Pa = It(null), fu = It(0);
  function Gf(t, e) {
    t = Ha, Lt(fu, t), Lt(Pa, e), Ha = t | e.baseLanes;
  }
  function uc() {
    Lt(fu, Ha), Lt(Pa, Pa.current);
  }
  function sc() {
    Ha = fu.current, te(Pa), te(fu);
  }
  var pe = It(null), xe = null;
  function tl(t) {
    var e = t.alternate;
    Lt(he, he.current & 1), Lt(pe, t), xe === null && (e === null || Pa.current !== null || e.memoizedState !== null) && (xe = t);
  }
  function cc(t) {
    Lt(he, he.current), Lt(pe, t), xe === null && (xe = t);
  }
  function Yf(t) {
    t.tag === 22 ? (Lt(he, he.current), Lt(pe, t), xe === null && (xe = t)) : el();
  }
  function el() {
    Lt(he, he.current), Lt(pe, pe.current);
  }
  function qe(t) {
    te(pe), xe === t && (xe = null), te(he);
  }
  var he = It(0);
  function si(t, e) {
    Lt(pe, pe.current), Lt(he, e);
  }
  function rc(t) {
    te(he), te(pe), xe === t && (xe = null);
  }
  function du(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Dr(a) || jr(a)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Ra = 0, bt = null, qt = null, ae = null, mu = !1, sn = !1, jl = !1, pu = 0, ci = 0, cn = null, Vv = 0;
  function $t() {
    throw Error(o(321));
  }
  function oc(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!Le(t[a], e[a])) return !1;
    return !0;
  }
  function fc(t, e, a, l, n, i) {
    return Ra = i, bt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, X.H = t === null || t.memoizedState === null ? Nd : Ad, jl = !1, i = a(l, n), jl = !1, sn && (i = Xf(
      e,
      a,
      l,
      n
    )), Vf(t), i;
  }
  function Vf(t) {
    X.H = Su;
    var e = qt !== null && qt.next !== null;
    if (Ra = 0, ae = qt = bt = null, mu = !1, ci = 0, cn = null, e) throw Error(o(300));
    t === null || le || (t = t.dependencies, t !== null && nu(t) && (le = !0));
  }
  function Xf(t, e, a, l) {
    bt = t;
    var n = 0;
    do {
      if (sn && (cn = null), ci = 0, sn = !1, 25 <= n) throw Error(o(301));
      if (n += 1, ae = qt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      X.H = Fv, i = e(a, l);
    } while (sn);
    return i;
  }
  function Xv() {
    var t = X.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? ri(e) : e, t = t.useState()[0], (qt !== null ? qt.memoizedState : null) !== t && (bt.flags |= 1024), e;
  }
  function dc() {
    var t = pu !== 0;
    return pu = 0, t;
  }
  function mc(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function pc(t) {
    if (mu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      mu = !1;
    }
    Ra = 0, ae = qt = bt = null, sn = !1, ci = pu = 0, cn = null;
  }
  function Te() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ae === null ? bt.memoizedState = ae = t : ae = ae.next = t, ae;
  }
  function Pt() {
    if (qt === null) {
      var t = bt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = qt.next;
    var e = ae === null ? bt.memoizedState : ae.next;
    if (e !== null)
      ae = e, qt = t;
    else {
      if (t === null)
        throw bt.alternate === null ? Error(o(467)) : Error(o(310));
      qt = t, t = {
        memoizedState: qt.memoizedState,
        baseState: qt.baseState,
        baseQueue: qt.baseQueue,
        queue: qt.queue,
        next: null
      }, ae === null ? bt.memoizedState = ae = t : ae = ae.next = t;
    }
    return ae;
  }
  function hu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ri(t) {
    var e = ci;
    return ci += 1, cn === null && (cn = []), t = wf(cn, t, e), e = bt, (ae === null ? e.memoizedState : ae.next) === null && (e = e.alternate, X.H = e === null || e.memoizedState === null ? Nd : Ad), t;
  }
  function vu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ri(t);
      if (t.$$typeof === H) return;
      if (t.$$typeof === j) return me(t);
    }
    throw Error(o(438, String(t)));
  }
  function hc(t) {
    var e = null, a = bt.updateQueue;
    if (a !== null && (e = a.memoCache), e == null) {
      var l = bt.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = hu(), bt.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++)
        a[l] = ea;
    return e.index++, a;
  }
  function wa(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function yu(t) {
    var e = Pt();
    return vc(e, qt, t);
  }
  function vc(t, e, a) {
    var l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var n = t.baseQueue, i = l.pending;
    if (i !== null) {
      if (n !== null) {
        var u = n.next;
        n.next = i.next, i.next = u;
      }
      e.baseQueue = n = i, l.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var f = u = null, m = null, N = e, O = !1;
      do {
        var U = N.lane & -536870913;
        if (U !== N.lane ? (Ct & U) === U : (Ra & U) === U) {
          var E = N.revertLane;
          if (E === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), U === zl && (O = !0);
          else if ((Ra & E) === E) {
            N = N.next, E === zl && (O = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, m === null ? (f = m = U, u = i) : m = m.next = U, bt.lanes |= E, il |= E;
          U = N.action, jl && a(i, U), i = N.hasEagerState ? N.eagerState : a(i, U);
        } else
          E = {
            lane: U,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, m === null ? (f = m = E, u = i) : m = m.next = E, bt.lanes |= U, il |= U;
        N = N.next;
      } while (N !== null && N !== e);
      if (m === null ? u = i : m.next = f, !Le(i, t.memoizedState) && (le = !0, O && (a = ln, a !== null)))
        throw a;
      t.memoizedState = i, t.baseState = u, t.baseQueue = m, l.lastRenderedState = i;
    }
    return n === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function yc(t) {
    var e = Pt(), a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch, n = a.pending, i = e.memoizedState;
    if (n !== null) {
      a.pending = null;
      var u = n = n.next;
      do
        i = t(i, u.action), u = u.next;
      while (u !== n);
      Le(i, e.memoizedState) || (le = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), a.lastRenderedState = i;
    }
    return [i, l];
  }
  function Qf(t, e, a) {
    var l = bt, n = Pt(), i = St;
    if (i) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = e();
    var u = !Le(
      (qt || n).memoizedState,
      a
    );
    if (u && (n.memoizedState = a, le = !0), n = n.queue, xc(Jf.bind(null, l, n, t), [
      t
    ]), t = n.getSnapshot !== e || u || ae !== null && (ae.memoizedState.tag & 1) !== 0, rn(
      t ? 9 : 8,
      { destroy: void 0 },
      Kf.bind(null, l, n, a, e),
      null
    ), t) {
      if (l.flags |= 2048, Gt === null) throw Error(o(349));
      i || (Ra & 127) !== 0 || Zf(l, e, a);
    }
    return a;
  }
  function Zf(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = bt.updateQueue, e === null ? (e = hu(), bt.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function Kf(t, e, a, l) {
    e.value = a, e.getSnapshot = l, If(e) && $f(t);
  }
  function Jf(t, e, a) {
    return a(function() {
      If(e) && $f(t);
    });
  }
  function If(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !Le(t, a);
    } catch {
      return !0;
    }
  }
  function $f(t) {
    var e = Sl(t, 2);
    e !== null && je(e, t, 2);
  }
  function gc(t) {
    var e = Te();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), jl) {
        Ya(!0);
        try {
          a();
        } finally {
          Ya(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: wa,
      lastRenderedState: t
    }, e;
  }
  function Ff(t, e, a, l) {
    return t.baseState = a, vc(
      t,
      qt,
      typeof l == "function" ? l : wa
    );
  }
  function Qv(t, e, a, l, n) {
    if (xu(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(u) {
          i.listeners.push(u);
        }
      };
      X.T !== null ? a(!0) : i.isTransition = !1, l(i), a = e.pending, a === null ? (i.next = e.pending = i, Wf(e, i)) : (i.next = a.next, e.pending = a.next = i);
    }
  }
  function Wf(t, e) {
    var a = e.action, l = e.payload, n = t.state;
    if (e.isTransition) {
      var i = X.T, u = {};
      u.types = i !== null ? i.types : null, X.T = u;
      try {
        var f = a(n, l), m = X.S;
        m !== null && m(u, f), Pf(t, e, f);
      } catch (N) {
        bc(t, e, N);
      } finally {
        i !== null && u.types !== null && (i.types = u.types), X.T = i;
      }
    } else
      try {
        i = a(n, l), Pf(t, e, i);
      } catch (N) {
        bc(t, e, N);
      }
  }
  function Pf(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        td(t, e, l);
      },
      function(l) {
        return bc(t, e, l);
      }
    ) : td(t, e, a);
  }
  function td(t, e, a) {
    e.status = "fulfilled", e.value = a, ed(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Wf(t, a)));
  }
  function bc(t, e, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = a, ed(e), e = e.next;
      while (e !== l);
    }
    t.action = null;
  }
  function ed(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function ad(t, e) {
    return e;
  }
  function ld(t, e) {
    if (St) {
      var a = Gt.formState;
      if (a !== null) {
        t: {
          var l = bt;
          if (St) {
            if (Yt) {
              e: {
                for (var n = Yt, i = Fe; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (n = Pe(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Yt = Pe(
                  n.nextSibling
                ), l = n.data === "F!";
                break t;
              }
            }
            Ka(l);
          }
          l = !1;
        }
        l && (e = a[0]);
      }
    }
    return a = Te(), a.memoizedState = a.baseState = e, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ad,
      lastRenderedState: e
    }, a.queue = l, a = Ed.bind(
      null,
      bt,
      l
    ), l.dispatch = a, l = gc(!1), i = Nc.bind(
      null,
      bt,
      !1,
      l.queue
    ), l = Te(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = n, a = Qv.bind(
      null,
      bt,
      n,
      i,
      a
    ), n.dispatch = a, l.memoizedState = t, [e, a, !1];
  }
  function nd(t) {
    var e = Pt();
    return id(e, qt, t);
  }
  function id(t, e, a) {
    if (e = vc(
      t,
      e,
      ad
    )[0], t = yu(wa)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = ri(e);
      } catch (u) {
        throw u === nn ? su : u;
      }
    else l = e;
    e = Pt();
    var n = e.queue, i = n.dispatch;
    return a !== e.memoizedState && (bt.flags |= 2048, rn(
      9,
      { destroy: void 0 },
      Zv.bind(null, n, a),
      null
    )), [l, i, t];
  }
  function Zv(t, e) {
    t.action = e;
  }
  function ud(t) {
    var e = Pt(), a = qt;
    if (a !== null)
      return id(e, a, t);
    Pt(), e = e.memoizedState, a = Pt();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [e, l, !1];
  }
  function rn(t, e, a, l) {
    return t = { tag: t, create: a, deps: l, inst: e, next: null }, e = bt.updateQueue, e === null && (e = hu(), bt.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t;
  }
  function sd() {
    return Pt().memoizedState;
  }
  function gu(t, e, a, l) {
    var n = Te();
    bt.flags |= t, n.memoizedState = rn(
      1 | e,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function bu(t, e, a, l) {
    var n = Pt();
    l = l === void 0 ? null : l;
    var i = n.memoizedState.inst;
    qt !== null && l !== null && oc(l, qt.memoizedState.deps) ? n.memoizedState = rn(e, i, a, l) : (bt.flags |= t, n.memoizedState = rn(
      1 | e,
      i,
      a,
      l
    ));
  }
  function cd(t, e) {
    gu(8390656, 8, t, e);
  }
  function xc(t, e) {
    bu(2048, 8, t, e);
  }
  function Kv(t) {
    bt.flags |= 4;
    var e = bt.updateQueue;
    if (e === null)
      e = hu(), bt.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function rd(t) {
    var e = Pt().memoizedState;
    return Kv({ ref: e, nextImpl: t }), function() {
      if ((jt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function od(t, e) {
    return bu(4, 2, t, e);
  }
  function fd(t, e) {
    return bu(4, 4, t, e);
  }
  function dd(t, e) {
    if (typeof e == "function") {
      t = t();
      var a = e(t);
      return function() {
        typeof a == "function" ? a() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function md(t, e, a) {
    a = a != null ? a.concat([t]) : null, bu(4, 4, dd.bind(null, e, t), a);
  }
  function Sc() {
  }
  function pd(t, e) {
    var a = Pt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && oc(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t);
  }
  function hd(t, e) {
    var a = Pt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && oc(e, l[1]))
      return l[0];
    if (l = t(), jl) {
      Ya(!0);
      try {
        t();
      } finally {
        Ya(!1);
      }
    }
    return a.memoizedState = [l, e], l;
  }
  function Ec(t, e, a) {
    return a === void 0 || (Ra & 1073741824) !== 0 && (Ct & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = Nm(), bt.lanes |= t, il |= t, a);
  }
  function vd(t, e, a, l) {
    return Le(a, e) ? a : Pa.current !== null ? (t = Ec(t, a, l), Le(t, e) || (le = !0), t) : (Ra & 106) === 0 || (Ra & 1073741824) !== 0 && (Ct & 261930) === 0 ? (le = !0, t.memoizedState = a) : (t = Nm(), bt.lanes |= t, il |= t, e);
  }
  function yd(t, e, a, l, n) {
    var i = tt.p;
    tt.p = i !== 0 && 8 > i ? i : 8;
    var u = X.T, f = {};
    f.types = u !== null ? u.types : null, X.T = f, Nc(t, !1, e, a);
    try {
      var m = n(), N = X.S;
      if (N !== null && N(f, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var O = Yv(
          m,
          l
        );
        oi(
          t,
          e,
          O,
          Xe(t)
        );
      } else
        oi(
          t,
          e,
          l,
          Xe(t)
        );
    } catch (U) {
      oi(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: U },
        Xe()
      );
    } finally {
      tt.p = i, u !== null && f.types !== null && (u.types = f.types), X.T = u;
    }
  }
  function Jv() {
  }
  function Tc(t, e, a, l) {
    if (t.tag !== 5) throw Error(o(476));
    var n = gd(t).queue;
    yd(
      t,
      n,
      e,
      ie,
      a === null ? Jv : function() {
        return bd(t), a(l);
      }
    );
  }
  function gd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ie,
      baseState: ie,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wa,
        lastRenderedState: ie
      },
      next: null
    };
    var a = {};
    return e.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wa,
        lastRenderedState: a
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function bd(t) {
    var e = gd(t);
    e.next === null && (e = t.alternate.memoizedState), oi(
      t,
      e.next.queue,
      {},
      Xe()
    );
  }
  function Cc() {
    return me(_n);
  }
  function xd() {
    return Pt().memoizedState;
  }
  function Sd() {
    return Pt().memoizedState;
  }
  function Iv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = Xe();
          t = Fa(a);
          var l = Wa(e, t, a);
          l !== null && (je(l, e, a), li(l, e, a)), e = { cache: Ws() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function $v(t, e, a) {
    var l = Xe();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xu(t) ? Td(e, a) : (a = Vs(t, e, a, l), a !== null && (je(a, t, l), Cd(a, e, l)));
  }
  function Ed(t, e, a) {
    var l = Xe();
    oi(t, e, a, l);
  }
  function oi(t, e, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (xu(t)) Td(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var u = e.lastRenderedState, f = i(u, a);
          if (n.hasEagerState = !0, n.eagerState = f, Le(f, u))
            return Fi(t, e, n, 0), Gt === null && $i(), !1;
        } catch {
        } finally {
        }
      if (a = Vs(t, e, n, l), a !== null)
        return je(a, t, l), Cd(a, e, l), !0;
    }
    return !1;
  }
  function Nc(t, e, a, l) {
    if (l = {
      lane: 2,
      revertLane: hr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xu(t)) {
      if (e) throw Error(o(479));
    } else
      e = Vs(
        t,
        a,
        l,
        2
      ), e !== null && je(e, t, 2);
  }
  function xu(t) {
    var e = t.alternate;
    return t === bt || e !== null && e === bt;
  }
  function Td(t, e) {
    sn = mu = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function Cd(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, Co(t, a);
    }
  }
  var Su = {
    readContext: me,
    use: vu,
    useCallback: $t,
    useContext: $t,
    useEffect: $t,
    useImperativeHandle: $t,
    useLayoutEffect: $t,
    useInsertionEffect: $t,
    useMemo: $t,
    useReducer: $t,
    useRef: $t,
    useState: $t,
    useDebugValue: $t,
    useDeferredValue: $t,
    useTransition: $t,
    useSyncExternalStore: $t,
    useId: $t,
    useHostTransitionStatus: $t,
    useFormState: $t,
    useActionState: $t,
    useOptimistic: $t,
    useMemoCache: $t,
    useCacheRefresh: $t,
    useEffectEvent: $t
  }, Nd = {
    readContext: me,
    use: vu,
    useCallback: function(t, e) {
      return Te().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: me,
    useEffect: cd,
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, gu(
        4194308,
        4,
        dd.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return gu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      gu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var a = Te();
      e = e === void 0 ? null : e;
      var l = t();
      if (jl) {
        Ya(!0);
        try {
          t();
        } finally {
          Ya(!1);
        }
      }
      return a.memoizedState = [l, e], l;
    },
    useReducer: function(t, e, a) {
      var l = Te();
      if (a !== void 0) {
        var n = a(e);
        if (jl) {
          Ya(!0);
          try {
            a(e);
          } finally {
            Ya(!1);
          }
        }
      } else n = e;
      return l.memoizedState = l.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, l.queue = t, t = t.dispatch = $v.bind(
        null,
        bt,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var e = Te();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = gc(t);
      var e = t.queue, a = Ed.bind(null, bt, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: Sc,
    useDeferredValue: function(t, e) {
      var a = Te();
      return Ec(a, t, e);
    },
    useTransition: function() {
      var t = gc(!1);
      return t = yd.bind(
        null,
        bt,
        t.queue,
        !0,
        !1
      ), Te().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, a) {
      var l = bt, n = Te();
      if (St) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = e(), Gt === null)
          throw Error(o(349));
        (Ct & 127) !== 0 || Zf(l, e, a);
      }
      n.memoizedState = a;
      var i = { value: a, getSnapshot: e };
      return n.queue = i, cd(Jf.bind(null, l, i, t), [
        t
      ]), l.flags |= 2048, rn(
        9,
        { destroy: void 0 },
        Kf.bind(
          null,
          l,
          i,
          a,
          e
        ),
        null
      ), a;
    },
    useId: function() {
      var t = Te(), e = Gt.identifierPrefix;
      if (St) {
        var a = da, l = fa;
        a = (l & ~(1 << 32 - He(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = pu++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = Vv++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Cc,
    useFormState: ld,
    useActionState: ld,
    useOptimistic: function(t) {
      var e = Te();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = Nc.bind(
        null,
        bt,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: hc,
    useCacheRefresh: function() {
      return Te().memoizedState = Iv.bind(
        null,
        bt
      );
    },
    useEffectEvent: function(t) {
      var e = Te(), a = { impl: t };
      return e.memoizedState = a, function() {
        if ((jt & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Ad = {
    readContext: me,
    use: vu,
    useCallback: pd,
    useContext: me,
    useEffect: xc,
    useImperativeHandle: md,
    useInsertionEffect: od,
    useLayoutEffect: fd,
    useMemo: hd,
    useReducer: yu,
    useRef: sd,
    useState: function() {
      return yu(wa);
    },
    useDebugValue: Sc,
    useDeferredValue: function(t, e) {
      var a = Pt();
      return vd(
        a,
        qt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = yu(wa)[0], e = Pt().memoizedState;
      return [
        typeof t == "boolean" ? t : ri(t),
        e
      ];
    },
    useSyncExternalStore: Qf,
    useId: xd,
    useHostTransitionStatus: Cc,
    useFormState: nd,
    useActionState: nd,
    useOptimistic: function(t, e) {
      var a = Pt();
      return Ff(a, qt, t, e);
    },
    useMemoCache: hc,
    useCacheRefresh: Sd,
    useEffectEvent: rd
  }, Fv = {
    readContext: me,
    use: vu,
    useCallback: pd,
    useContext: me,
    useEffect: xc,
    useImperativeHandle: md,
    useInsertionEffect: od,
    useLayoutEffect: fd,
    useMemo: hd,
    useReducer: yc,
    useRef: sd,
    useState: function() {
      return yc(wa);
    },
    useDebugValue: Sc,
    useDeferredValue: function(t, e) {
      var a = Pt();
      return qt === null ? Ec(a, t, e) : vd(
        a,
        qt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = yc(wa)[0], e = Pt().memoizedState;
      return [
        typeof t == "boolean" ? t : ri(t),
        e
      ];
    },
    useSyncExternalStore: Qf,
    useId: xd,
    useHostTransitionStatus: Cc,
    useFormState: ud,
    useActionState: ud,
    useOptimistic: function(t, e) {
      var a = Pt();
      return qt !== null ? Ff(a, qt, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: hc,
    useCacheRefresh: Sd,
    useEffectEvent: rd
  };
  function Ac(t, e, a, l) {
    e = t.memoizedState, a = a(l, e), a = a == null ? e : V({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var zc = {
    enqueueSetState: function(t, e, a) {
      t = t._reactInternals;
      var l = Xe(), n = Fa(l);
      n.payload = e, a != null && (n.callback = a), e = Wa(t, n, l), e !== null && (je(e, t, l), li(e, t, l));
    },
    enqueueReplaceState: function(t, e, a) {
      t = t._reactInternals;
      var l = Xe(), n = Fa(l);
      n.tag = 1, n.payload = e, a != null && (n.callback = a), e = Wa(t, n, l), e !== null && (je(e, t, l), li(e, t, l));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var a = Xe(), l = Fa(a);
      l.tag = 2, e != null && (l.callback = e), e = Wa(t, l, a), e !== null && (je(e, t, a), li(e, t, a));
    }
  };
  function zd(t, e, a, l, n, i, u) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, i, u) : e.prototype && e.prototype.isPureReactComponent ? !In(a, l) || !In(n, i) : !0;
  }
  function _d(t, e, a, l) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, l), e.state !== t && zc.enqueueReplaceState(e, e.state, null);
  }
  function Rl(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var l in e)
        l !== "ref" && (a[l] = e[l]);
    }
    if (t = t.defaultProps) {
      a === e && (a = V({}, a));
      for (var n in t)
        a[n] === void 0 && (a[n] = t[n]);
    }
    return a;
  }
  function Md(t) {
    Ii(t);
  }
  function Od(t) {
    console.error(t);
  }
  function Dd(t) {
    Ii(t);
  }
  function Eu(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function jd(t, e, a) {
    try {
      var l = t.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function _c(t, e, a) {
    return a = Fa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Eu(t, e);
    }, a;
  }
  function Rd(t) {
    return t = Fa(t), t.tag = 3, t;
  }
  function wd(t, e, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = l.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        jd(e, a, l);
      };
    }
    var u = a.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (t.callback = function() {
      jd(e, a, l), typeof n != "function" && (ul === null ? ul = /* @__PURE__ */ new Set([this]) : ul.add(this));
      var f = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Wv(t, e, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (e = a.alternate, e !== null && Nl(
        e,
        a,
        n,
        !0
      ), a = pe.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return xe === null ? Vu() : a.alternate === null && Ft === 0 && (Ft = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === cu ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), dr(t, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === cu ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), dr(t, l, n)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return dr(t, l, n), Vu(), !1;
    }
    if (St)
      return e = pe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, l !== Js && (t = Error(o(422), { cause: l }), Wn(Je(t, a)))) : (l !== Js && (e = Error(o(423), {
        cause: l
      }), Wn(
        Je(e, a)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, l = Je(l, a), n = _c(
        t.stateNode,
        l,
        n
      ), nc(t, n), Ft !== 4 && (Ft = 2)), !1;
    var i = Error(o(520), { cause: l });
    if (i = Je(i, a), gi === null ? gi = [i] : gi.push(i), Ft !== 4 && (Ft = 2), e === null) return !0;
    l = Je(l, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = n & -n, a.lanes |= t, t = _c(a.stateNode, l, t), nc(a, t), !1;
        case 1:
          if (e = a.type, i = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (ul === null || !ul.has(i))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = Rd(n), wd(
              n,
              t,
              a,
              l
            ), nc(a, n), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Mc = Error(o(461)), le = !1;
  function ue(t, e, a, l) {
    e.child = t === null ? Bf(e, null, a, l) : Dl(
      e,
      t.child,
      a,
      l
    );
  }
  function kd(t, e, a, l, n) {
    a = a.render;
    var i = e.ref;
    if ("ref" in l) {
      var u = {};
      for (var f in l)
        f !== "ref" && (u[f] = l[f]);
    } else u = l;
    return Al(e), l = fc(
      t,
      e,
      a,
      u,
      i,
      n
    ), f = dc(), t !== null && !le ? (mc(t, e, n), ka(t, e, n)) : (St && f && eu(e), e.flags |= 1, ue(t, e, l, n), e.child);
  }
  function Ud(t, e, a, l, n) {
    if (t === null) {
      var i = a.type;
      return typeof i == "function" && !Xs(i) && i.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = i, Hd(
        t,
        e,
        i,
        l,
        n
      )) : (t = Pi(
        a.type,
        null,
        l,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Hc(t, n)) {
      var u = i.memoizedProps;
      if (a = a.compare, a = a !== null ? a : In, a(u, l) && t.ref === e.ref)
        return ka(t, e, n);
    }
    return e.flags |= 1, t = Ma(i, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Hd(t, e, a, l, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (In(i, l) && t.ref === e.ref)
        if (le = !1, e.pendingProps = l = i, Hc(t, n))
          (t.flags & 131072) !== 0 && (le = !0);
        else
          return e.lanes = t.lanes, ka(t, e, n);
    }
    return Oc(
      t,
      e,
      a,
      l,
      n
    );
  }
  function Bd(t, e, a, l) {
    var n = l.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | a : a, t !== null) {
          for (l = e.child = t.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~i;
        } else l = 0, e.child = null;
        return Ld(
          t,
          e,
          i,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && uu(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Gf(e, i) : uc(), Yf(e);
      else
        return l = e.lanes = 536870912, Ld(
          t,
          e,
          i !== null ? i.baseLanes | a : a,
          a,
          l
        );
    } else
      i !== null ? (uu(e, i.cachePool), Gf(e, i), el(), e.memoizedState = null) : (t !== null && uu(e, null), uc(), el());
    return ue(t, e, n, a), e.child;
  }
  function fi(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Ld(t, e, a, l, n) {
    var i = tc();
    return i = i === null ? null : { parent: ee._currentValue, pool: i }, e.memoizedState = {
      baseLanes: a,
      cachePool: i
    }, t !== null && uu(e, null), uc(), Yf(e), t !== null && Nl(t, e, l, !0), e.childLanes = n, null;
  }
  function Tu(t, e) {
    return e = Cu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function qd(t, e, a) {
    return Dl(e, t.child, null, a), t = Tu(e, e.pendingProps), t.flags |= 2, qe(e), e.memoizedState = null, t;
  }
  function Pv(t, e, a) {
    var l = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (St) {
        if (l.mode === "hidden")
          return t = Tu(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, fi(null, t);
        if (cc(e), (t = Yt) ? (t = dp(
          t,
          Fe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Qa !== null ? { id: fa, overflow: da } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Tf(t), a.return = e, e.child = a, re = e, Yt = null)) : t = null, t === null) throw Ka(e);
        return e.lanes = 536870912, null;
      }
      return Tu(e, l);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var u = i.dehydrated;
      if (cc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = qd(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (le || Nl(t, e, a, !1), n = (a & t.childLanes) !== 0, le || n) {
        if (Pa.current === null) {
          if (l = Gt, l !== null && (u = No(l, a), u !== 0 && u !== i.retryLane))
            throw i.retryLane = u, Sl(t, u), je(l, t, u), Mc;
          Vu();
        }
        e = qd(
          t,
          e,
          a
        );
      } else
        t = i.treeContext, Yt = Pe(u.nextSibling), re = e, St = !0, Za = null, Fe = !1, t !== null && Af(e, t), e = Tu(e, l), e.flags |= 134221824;
      return e;
    }
    return t = Ma(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function on(t, e) {
    var a = e.ref;
    if (a === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function Oc(t, e, a, l, n) {
    return Al(e), a = fc(
      t,
      e,
      a,
      l,
      void 0,
      n
    ), l = dc(), t !== null && !le ? (mc(t, e, n), ka(t, e, n)) : (St && l && eu(e), e.flags |= 1, ue(t, e, a, n), e.child);
  }
  function Gd(t, e, a, l, n, i) {
    return Al(e), e.updateQueue = null, a = Xf(
      e,
      l,
      a,
      n
    ), Vf(t), l = dc(), t !== null && !le ? (mc(t, e, i), ka(t, e, i)) : (St && l && eu(e), e.flags |= 1, ue(t, e, a, i), e.child);
  }
  function Yd(t, e, a, l, n) {
    if (Al(e), e.stateNode === null) {
      var i = Pl, u = a.contextType;
      typeof u == "object" && u !== null && (i = me(u)), i = new a(l, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = zc, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = l, i.state = e.memoizedState, i.refs = {}, ac(e), u = a.contextType, i.context = typeof u == "object" && u !== null ? me(u) : Pl, i.state = e.memoizedState, u = a.getDerivedStateFromProps, typeof u == "function" && (Ac(
        e,
        a,
        u,
        l
      ), i.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (u = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), u !== i.state && zc.enqueueReplaceState(i, i.state, null), ii(e, l, i, n), ni(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      i = e.stateNode;
      var f = e.memoizedProps, m = Rl(a, f);
      i.props = m;
      var N = i.context, O = a.contextType;
      u = Pl, typeof O == "object" && O !== null && (u = me(O));
      var U = a.getDerivedStateFromProps;
      O = typeof U == "function" || typeof i.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, O || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (f || N !== u) && _d(
        e,
        i,
        l,
        u
      ), $a = !1;
      var E = e.memoizedState;
      i.state = E, ii(e, l, i, n), ni(), N = e.memoizedState, f || E !== N || $a ? (typeof U == "function" && (Ac(
        e,
        a,
        U,
        l
      ), N = e.memoizedState), (m = $a || zd(
        e,
        a,
        m,
        l,
        E,
        N,
        u
      )) ? (O || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = N), i.props = l, i.state = N, i.context = u, l = m) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      i = e.stateNode, lc(t, e), u = e.memoizedProps, O = Rl(a, u), i.props = O, U = e.pendingProps, E = i.context, N = a.contextType, m = Pl, typeof N == "object" && N !== null && (m = me(N)), f = a.getDerivedStateFromProps, (N = typeof f == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== U || E !== m) && _d(
        e,
        i,
        l,
        m
      ), $a = !1, E = e.memoizedState, i.state = E, ii(e, l, i, n), ni();
      var M = e.memoizedState;
      u !== U || E !== M || $a || t !== null && t.dependencies !== null && nu(t.dependencies) ? (typeof f == "function" && (Ac(
        e,
        a,
        f,
        l
      ), M = e.memoizedState), (O = $a || zd(
        e,
        a,
        O,
        l,
        E,
        M,
        m
      ) || t !== null && t.dependencies !== null && nu(t.dependencies)) ? (N || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, M, m), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        l,
        M,
        m
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = M), i.props = l, i.state = M, i.context = m, l = O) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return i = l, on(t, e), l = (e.flags & 128) !== 0, i || l ? (i = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && l ? (e.child = Dl(
      e,
      t.child,
      null,
      n
    ), e.child = Dl(
      e,
      null,
      a,
      n
    )) : ue(t, e, a, n), e.memoizedState = i.state, t = e.child) : t = ka(
      t,
      e,
      n
    ), t;
  }
  function Vd(t, e, a, l) {
    return Tl(), e.flags |= 256, ue(t, e, a, l), e.child;
  }
  var Dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function jc(t) {
    return { baseLanes: t, cachePool: jf() };
  }
  function Rc(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Ve), t;
  }
  function Xd(t, e, a) {
    var l = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, u;
    if ((u = i) || (u = t !== null && t.memoizedState === null ? !1 : (he.current & 2) !== 0), u && (n = !0, e.flags &= -129), u = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (St) {
        if (n ? tl(e) : el(), (t = Yt) ? (t = dp(
          t,
          Fe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Qa !== null ? { id: fa, overflow: da } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Tf(t), a.return = e, e.child = a, re = e, Yt = null)) : t = null, t === null) throw Ka(e);
        return jr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = l.children, l = l.fallback, n ? (el(), n = e.mode, i = Cu(
        { mode: "hidden", children: i },
        n
      ), l = El(
        l,
        n,
        a,
        null
      ), i.return = e, l.return = e, i.sibling = l, e.child = i, l = e.child, l.memoizedState = jc(a), l.childLanes = Rc(
        t,
        u,
        a
      ), e.memoizedState = Dc, fi(null, l)) : (tl(e), wc(e, i));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var m = f.dehydrated;
      if (m !== null)
        return t0(
          t,
          e,
          i,
          u,
          l,
          m,
          f,
          a
        );
    }
    return n ? (el(), n = l.fallback, i = e.mode, f = t.child, m = f.sibling, l = Ma(f, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = f.subtreeFlags & 1206910976, m !== null ? n = Ma(m, n) : (n = El(
      n,
      i,
      a,
      null
    ), n.flags |= 2), n.return = e, l.return = e, l.sibling = n, e.child = l, fi(null, l), l = e.child, n = t.child.memoizedState, n === null ? n = jc(a) : (i = n.cachePool, i !== null ? (f = ee._currentValue, i = i.parent !== f ? { parent: f, pool: f } : i) : i = jf(), n = {
      baseLanes: n.baseLanes | a,
      cachePool: i
    }), l.memoizedState = n, l.childLanes = Rc(
      t,
      u,
      a
    ), e.memoizedState = Dc, fi(t.child, l)) : (tl(e), a = t.child, t = a.sibling, a = Ma(a, {
      mode: "visible",
      children: l.children
    }), a.return = e, a.sibling = null, t !== null && (u = e.deletions, u === null ? (e.deletions = [t], e.flags |= 16) : u.push(t)), e.child = a, e.memoizedState = null, a);
  }
  function wc(t, e) {
    return e = Cu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Cu(t, e) {
    return t = _e(22, t, null, e), t.lanes = 0, t;
  }
  function Nu(t, e, a) {
    return Dl(e, t.child, null, a), t = wc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function t0(t, e, a, l, n, i, u, f) {
    if (a)
      return e.flags & 256 ? (tl(e), e.flags &= -257, Nu(
        t,
        e,
        f
      )) : e.memoizedState !== null ? (el(), e.child = t.child, e.flags |= 128, null) : (el(), i = n.fallback, u = e.mode, n = Cu(
        { mode: "visible", children: n.children },
        u
      ), i = El(
        i,
        u,
        f,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, Dl(e, t.child, null, f), n = e.child, n.memoizedState = jc(f), n.childLanes = Rc(
        t,
        l,
        f
      ), e.memoizedState = Dc, fi(null, n));
    if (tl(e), jr(i)) {
      if (l = i.nextSibling && i.nextSibling.dataset, l) var m = l.dgst;
      return l = m, l !== "" && (n = Error(o(419)), n.stack = "", n.digest = l, Wn({ value: n, source: null, stack: null })), Nu(
        t,
        e,
        f
      );
    }
    if (le || Nl(t, e, f, !1), l = (f & t.childLanes) !== 0, le || l) {
      if (Pa.current !== null)
        return Nu(
          t,
          e,
          f
        );
      if (l = Gt, l !== null && (n = No(
        l,
        f
      ), n !== 0 && n !== u.retryLane))
        throw u.retryLane = n, Sl(t, n), je(l, t, n), Mc;
      return Dr(i) || Vu(), Nu(
        t,
        e,
        f
      );
    }
    return Dr(i) ? (e.flags |= 192, e.child = t.child, null) : (t = u.treeContext, Yt = Pe(i.nextSibling), re = e, St = !0, Za = null, Fe = !1, t !== null && Af(e, t), e = wc(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Qd(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), lu(t.return, e, a);
  }
  function Zd(t) {
    for (var e = null; t !== null; ) {
      var a = t.alternate;
      a !== null && du(a) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Au(t, e, a, l, n, i) {
    var u = t.memoizedState;
    u === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: i
    } : (u.isBackwards = e, u.rendering = null, u.renderingStartTime = 0, u.last = l, u.tail = a, u.tailMode = n, u.treeForkCount = i);
  }
  function kc(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var a = e.sibling;
      e.sibling = t.child, t.child = e, e = a;
    }
  }
  function Uc(t, e, a) {
    var l = e.pendingProps, n = l.revealOrder, i = l.tail;
    l = l.children;
    var u = he.current;
    if (e.flags & 128)
      return si(e, u), null;
    var f = (u & 2) !== 0;
    if (f ? (u = u & 1 | 2, e.flags |= 128) : u &= 1, si(e, u), n === "backwards" && t !== null ? (kc(t), ue(t, e, l, a), kc(t)) : ue(t, e, l, a), l = St ? Fn : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Qd(t, a, e);
        else if (t.tag === 19)
          Qd(t, a, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        a = Zd(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null, kc(e)), Au(
          e,
          !0,
          n,
          null,
          i,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && du(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = a, a = n, n = t;
        }
        Au(
          e,
          !0,
          a,
          null,
          i,
          l
        );
        break;
      case "together":
        Au(
          e,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        a = Zd(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null), Au(
          e,
          !1,
          n,
          a,
          i,
          l
        );
    }
    return e.child;
  }
  function Kd(t, e, a) {
    var l = e.pendingProps;
    return Ja(e, e.type, l.value), ue(t, e, l.children, a), e.child;
  }
  function ka(t, e, a) {
    if (t !== null && (e.dependencies = t.dependencies), il |= e.lanes, (a & e.childLanes) === 0)
      if (t !== null) {
        if (Nl(
          t,
          e,
          a,
          !1
        ), (a & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, a = Ma(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        t = t.sibling, a = a.sibling = Ma(t, t.pendingProps), a.return = e;
      a.sibling = null;
    }
    return e.child;
  }
  function Hc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && nu(t)));
  }
  function e0(t, e, a) {
    switch (e.tag) {
      case 3:
        we(e, e.stateNode.containerInfo), Ja(e, ee, t.memoizedState.cache), Tl();
        break;
      case 27:
      case 5:
        Ta(e);
        break;
      case 4:
        we(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ja(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, cc(e), null;
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return tl(e), e.flags |= 128, null;
          l = Nl(
            t,
            e,
            a,
            !1
          );
          var n = e.child.childLanes;
          return l || (a & n) !== 0 ? Xd(t, e, a) : (tl(e), t = ka(
            t,
            e,
            a
          ), t !== null ? t.sibling : null);
        }
        tl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Uc(
            t,
            e,
            a
          );
        if (n = (t.flags & 128) !== 0, l = (a & e.childLanes) !== 0, l || (Nl(
          t,
          e,
          a,
          !1
        ), l = (a & e.childLanes) !== 0), n) {
          if (l)
            return Uc(
              t,
              e,
              a
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), si(e, he.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, Bd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        Ja(e, ee, t.memoizedState.cache);
    }
    return ka(t, e, a);
  }
  function Jd(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        le = !0;
      else {
        if (!Hc(t, a) && (e.flags & 128) === 0)
          return le = !1, e0(
            t,
            e,
            a
          );
        le = (t.flags & 131072) !== 0;
      }
    else
      le = !1, St && (e.flags & 1048576) !== 0 && Nf(e, Fn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = Ml(e.elementType), e.type = t, typeof t == "function")
            Xs(t) ? (l = Rl(t, l), e.tag = 1, e = Yd(
              null,
              e,
              t,
              l,
              a
            )) : (e.tag = 0, e = Oc(
              null,
              e,
              t,
              l,
              a
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === D) {
                e.tag = 11, e = kd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === I) {
                e.tag = 14, e = Ud(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === j) {
                e.tag = 10, e.type = t, e = Kd(
                  null,
                  e,
                  a
                );
                break t;
              }
            }
            throw e = Y(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return Oc(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 1:
        return l = e.type, n = Rl(
          l,
          e.pendingProps
        ), Yd(
          t,
          e,
          l,
          n,
          a
        );
      case 3:
        t: {
          if (we(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          l = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, lc(t, e), ii(e, l, null, a);
          var u = e.memoizedState;
          if (l = u.cache, Ja(e, ee, l), l !== i.cache && Fs(
            e,
            [ee],
            a,
            !0
          ), ni(), l = u.element, i.isDehydrated)
            if (i = {
              element: l,
              isDehydrated: !1,
              cache: u.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Vd(
                t,
                e,
                l,
                a
              );
              break t;
            } else if (l !== n) {
              n = Je(
                Error(o(424)),
                e
              ), Wn(n), e = Vd(
                t,
                e,
                l,
                a
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Yt = Pe(t.firstChild), re = e, St = !0, Za = null, Fe = !0, a = Bf(
                e,
                null,
                l,
                a
              ), e.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (Tl(), l === n) {
              e = ka(
                t,
                e,
                a
              );
              break t;
            }
            ue(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return on(t, e), t === null ? (a = bp(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : St || (e.stateNode = Wm(
          e.type,
          e.pendingProps,
          yt.current,
          e
        )) : e.memoizedState = bp(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Ta(e), t === null && St && (l = e.stateNode = hp(
          e.type,
          e.pendingProps,
          yt.current
        ), re = e, Fe = !0, n = Yt, rl(e.type) ? (Rr = n, Yt = Pe(l.firstChild)) : Yt = n), ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), on(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && St && ((n = l = Yt) && (l = I0(
          l,
          e.type,
          e.pendingProps,
          Fe
        ), l !== null ? (e.stateNode = l, re = e, Yt = Pe(l.firstChild), Fe = !1, n = !0) : n = !1), n || Ka(e)), Ta(e), n = e.type, i = e.pendingProps, u = t !== null ? t.memoizedProps : null, l = i.children, Cr(n, i) ? l = null : u !== null && Cr(n, u) && (e.flags |= 32), e.memoizedState !== null && (n = fc(
          t,
          e,
          Xv,
          null,
          null,
          a
        ), _n._currentValue = n), on(t, e), ue(t, e, l, a), e.child;
      case 6:
        return t === null && St && ((t = a = Yt) && (a = $0(
          a,
          e.pendingProps,
          Fe
        ), a !== null ? (e.stateNode = a, re = e, Yt = null, t = !0) : t = !1), t || Ka(e)), null;
      case 13:
        return Xd(t, e, a);
      case 4:
        return we(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = Dl(
          e,
          null,
          l,
          a
        ) : ue(t, e, l, a), e.child;
      case 11:
        return kd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return l = e.pendingProps, on(t, e), ue(t, e, l, a), e.child;
      case 8:
        return ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return Kd(t, e, a);
      case 9:
        return n = e.type._context, l = e.pendingProps.children, Al(e), n = me(n), l = l(n), e.flags |= 1, ue(t, e, l, a), e.child;
      case 14:
        return Ud(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return Hd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return Uc(t, e, a);
      case 31:
        return Pv(t, e, a);
      case 22:
        return Bd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return Al(e), l = me(ee), t === null ? (n = tc(), n === null && (n = Gt, i = Ws(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= a), n = i), e.memoizedState = { parent: l, cache: n }, ac(e), Ja(e, ee, n)) : ((t.lanes & a) !== 0 && (lc(t, e), ii(e, null, null, a), ni()), n = t.memoizedState, i = e.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ja(e, ee, l)) : (l = i.cache, Ja(e, ee, l), l !== n.cache && Fs(
          e,
          [ee],
          a,
          !0
        ))), ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : St && eu(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : on(t, e), ue(t, e, l.children, a), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Ua(t) {
    t.flags |= 4;
  }
  function Bc(t, e, a, l, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = a === null ? Tp(e, l) : Tp(e, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Mm()) t.flags |= 8192;
        else
          throw Ol = cu, ec;
    } else t.flags &= -16777217;
  }
  function Id(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Cp(e))
      if (Mm()) t.flags |= 8192;
      else
        throw Ol = cu, ec;
  }
  function zu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Eo() : 536870912, t.lanes |= e, hn |= e);
  }
  function di(t, e) {
    if (!St)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = t.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t.tail = null : a.sibling = null;
      }
  }
  function Vt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
    if (e)
      for (var n = t.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 1206910976, l |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= l, t.childLanes = a, e;
  }
  function a0(t, e, a) {
    var l = e.pendingProps;
    switch (Ks(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Vt(e), null;
      case 1:
        return Vt(e), null;
      case 3:
        return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ja(ee), se(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (an(e) ? Ua(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Is())), Vt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (Ua(e), i !== null ? (Vt(e), Id(e, i)) : (Vt(e), Bc(
          e,
          n,
          null,
          l,
          a
        ))) : i ? i !== t.memoizedState ? (Ua(e), Vt(e), Id(e, i)) : (Vt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && Ua(e), Vt(e), Bc(
          e,
          n,
          t,
          l,
          a
        )), null;
      case 27:
        if (qa(e), a = yt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && Ua(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Vt(e), e.subtreeFlags &= -33554433, null;
          }
          t = G.current, an(e) ? zf(e) : (t = hp(n, l, a), e.stateNode = t, Ua(e));
        }
        return Vt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (qa(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && Ua(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Vt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = G.current, an(e))
            zf(e);
          else {
            var u = Ti(
              yt.current
            );
            switch (i) {
              case 1:
                i = u.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = u.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = u.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = u.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof l.is == "string" ? u.createElement("select", {
                      is: l.is
                    }) : u.createElement("select"), l.multiple ? i.multiple = !0 : l.size && (i.size = l.size);
                    break;
                  default:
                    i = typeof l.is == "string" ? u.createElement(n, { is: l.is }) : u.createElement(n);
                }
            }
            i[de] = e, i[ze] = l;
            t: for (u = e.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6)
                i.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                u.child.return = u, u = u.child;
                continue;
              }
              if (u === e) break t;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === e)
                  break t;
                u = u.return;
              }
              u.sibling.return = u.return, u = u.sibling;
            }
            e.stateNode = i;
            t: switch (ye(i, n, l), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && Ua(e);
          }
        }
        return Vt(e), e.subtreeFlags &= -33554433, Bc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          a
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== l && Ua(e);
        else {
          if (typeof l != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = yt.current, an(e)) {
            if (t = e.stateNode, a = e.memoizedProps, l = null, n = re, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            t[de] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Jm(t.nodeValue, a)), t || Ka(e, !0);
          } else
            t = Ti(t).createTextNode(
              l
            ), t[de] = e, e.stateNode = t;
        }
        return Vt(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = an(e), a !== null) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[de] = e;
            } else
              Tl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Vt(e), t = !1;
          } else
            a = Is(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (qe(e), e) : (qe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Vt(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = an(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[de] = e;
            } else
              Tl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Vt(e), n = !1;
          } else
            n = Is(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (qe(e), e) : (qe(e), null);
        }
        return qe(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== n && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), zu(e, e.updateQueue), Vt(e), null);
      case 4:
        return se(), t === null && br(e.stateNode.containerInfo), e.flags |= 67108864, Vt(e), null;
      case 10:
        return ja(e.type), Vt(e), null;
      case 19:
        if (rc(e), l = e.memoizedState, l === null) return Vt(e), null;
        if (n = (e.flags & 128) !== 0, i = l.rendering, i === null)
          if (n) di(l, !1);
          else {
            if (Ft !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = du(t), i !== null) {
                  for (e.flags |= 128, di(l, !1), t = i.updateQueue, e.updateQueue = t, zu(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    Ef(a, t), a = a.sibling;
                  return si(
                    e,
                    he.current & 1 | 2
                  ), St && Oa(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && ke() > Lu && (e.flags |= 128, n = !0, di(l, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = du(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, zu(e, t), di(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !i.alternate && !St)
                return Vt(e), null;
            } else
              2 * ke() - l.renderingStartTime > Lu && a !== 536870912 && (e.flags |= 128, n = !0, di(l, !1), e.lanes = 4194304);
          l.isBackwards ? (i.sibling = e.child, e.child = i) : (t = l.last, t !== null ? t.sibling = i : e.child = i, l.last = i);
        }
        if (l.tail !== null) {
          t = l.tail;
          t: {
            for (a = t; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break t;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = ke(), t.sibling = null, i = he.current, i = n ? i & 1 | 2 : i & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || St ? si(e, i) : (a = i, Lt(pe, e), Lt(he, a), xe === null && (xe = e)), St && Oa(e, l.treeForkCount), t;
        }
        return Vt(e), null;
      case 22:
      case 23:
        return qe(e), sc(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (Vt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Vt(e), a = e.updateQueue, a !== null && zu(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && te(_l), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ja(ee), Vt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Vt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function l0(t, e) {
    switch (Ks(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return ja(ee), se(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return qa(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (qe(e), e.alternate === null)
            throw Error(o(340));
          Tl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (qe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          Tl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return rc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return se(), null;
      case 10:
        return ja(e.type), null;
      case 22:
      case 23:
        return qe(e), sc(), t !== null && te(_l), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ja(ee), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function $d(t, e) {
    switch (Ks(e), e.tag) {
      case 3:
        ja(ee), se();
        break;
      case 26:
      case 27:
      case 5:
        qa(e);
        break;
      case 4:
        se();
        break;
      case 31:
        e.memoizedState !== null && qe(e);
        break;
      case 13:
        qe(e);
        break;
      case 19:
        rc(e);
        break;
      case 10:
        ja(e.type);
        break;
      case 22:
      case 23:
        qe(e), sc(), t !== null && te(_l);
        break;
      case 24:
        ja(ee);
    }
  }
  function mi(t, e) {
    try {
      var a = e.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var i = a.create, u = a.inst;
            l = i(), u.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (f) {
      Ut(e, e.return, f);
    }
  }
  function al(t, e, a) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & t) === t) {
            var u = l.inst, f = u.destroy;
            if (f !== void 0) {
              u.destroy = void 0, n = e;
              var m = a, N = f;
              try {
                N();
              } catch (O) {
                Ut(
                  n,
                  m,
                  O
                );
              }
            }
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (O) {
      Ut(e, e.return, O);
    }
  }
  function Fd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        qf(e, a);
      } catch (l) {
        Ut(t, t.return, l);
      }
    }
  }
  function Wd(t, e, a) {
    a.props = Rl(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Ut(t, e, l);
    }
  }
  function ma(t, e) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, i = za(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = ip(i)), l = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var u = new Qe(t);
              h(
                t.child,
                !1,
                K0,
                u,
                void 0,
                void 0
              ), t.stateNode = u;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
      }
    } catch (f) {
      Ut(t, e, f);
    }
  }
  function ve(t, e) {
    var a = t.ref, l = t.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          Ut(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          Ut(t, e, n);
        }
      else a.current = null;
  }
  function _u(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var a = 0; a < e.length; a++)
        fp(
          t.stateNode,
          e[a]
        );
  }
  function Pd(t) {
    for (var e = t.return; e !== null && (qc(e) && fp(t.stateNode, e.stateNode), !Lc(e)); )
      e = e.return;
  }
  function pi(t) {
    for (var e = t.return; e !== null && (qc(e) && J0(t.stateNode, e.stateNode), !Lc(e)); )
      e = e.return;
  }
  function Lc(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function qc(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Gc(t) {
    var e = t.type, a = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break t;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Yc(t, e, a) {
    try {
      var l = t.stateNode;
      M0(l, t.type, a, e), l[ze] = e;
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function tm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && rl(t.type) || t.tag === 4;
  }
  function Vc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || tm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && rl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Xc(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(n, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(n), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = oa)), _u(t, l), Dt = !0;
    else if (n !== 4 && (n === 27 && (_u(t, l), l = null, rl(t.type) && (a = t.stateNode, e = null)), t = t.child, t !== null))
      for (Xc(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Xc(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Mu(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? a.insertBefore(n, e) : a.appendChild(n), _u(t, l), Dt = !0;
    else if (n !== 4 && (n === 27 && (_u(t, l), l = null, rl(t.type) && (a = t.stateNode)), t = t.child, t !== null))
      for (Mu(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Mu(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function em(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ye(e, l, a), e[de] = t, e[ze] = a;
    } catch (i) {
      Ut(t, t.return, i);
    }
  }
  var Ou = !1, Ge = null;
  function am(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Ou = !0);
  }
  var pa = null;
  function lm() {
    var t = pa;
    return pa = null, t;
  }
  var Me = 0;
  function fn(t, e, a, l, n) {
    return Me = 0, nm(
      t.child,
      e,
      a,
      l,
      n
    );
  }
  function nm(t, e, a, l, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var u = t.stateNode;
        if (l !== null) {
          var f = zr(u);
          l.push(f), f.view && (i = !0);
        } else
          i || zr(u).view && (i = !0);
        Ou = !0, lp(
          u,
          Me === 0 ? e : e + "_" + Me,
          a
        ), Me++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || nm(
        t.child,
        e,
        a,
        l,
        n
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function ha(t, e) {
    for (; t !== null; )
      t.tag === 5 ? np(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ha(
        t.child,
        e
      )), t = t.sibling;
  }
  function Du(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Du(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var a = e.name;
          e = _a(e.default, e.share), e !== "none" && (fn(
            t,
            a,
            e,
            null,
            !1
          ) || ha(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Qc(t, e) {
    if (t.tag === 30) {
      var a = t.stateNode, l = t.memoizedProps, n = za(l, a), i = _a(
        l.default,
        a.paired ? l.share : l.enter
      );
      i !== "none" ? fn(t, n, i, null, !1) ? (Du(t), a.paired || e || bn(t, l.onEnter)) : ha(t.child, !1) : Du(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Qc(t, e), t = t.sibling;
    else Du(t);
  }
  function Zc(t) {
    if (Ge !== null && Ge.size !== 0) {
      var e = Ge;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var a = t.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var n = e.get(l);
                if (n !== void 0) {
                  var i = _a(
                    a.default,
                    a.share
                  );
                  if (i !== "none" && (fn(
                    t,
                    l,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, bn(t, a.onShare)) : ha(t.child, !1)), e.delete(l), e.size === 0) break;
                }
              }
            }
            Zc(t);
          }
          t = t.sibling;
        }
    }
  }
  function Kc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, a = za(e, t.stateNode), l = Ge !== null ? Ge.get(a) : void 0, n = _a(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      n !== "none" && (fn(t, a, n, null, !1) ? l !== void 0 ? (n = t.stateNode, l.paired = n, n.paired = l, Ge.delete(a), bn(t, e.onShare)) : bn(t, e.onExit) : ha(t.child, !1)), Ge !== null && Zc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Kc(t), t = t.sibling;
    else
      Ge !== null && Zc(t);
  }
  function im(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = za(e, t.stateNode);
        e = _a(e.default, e.update), t.flags &= -5, e !== "none" && fn(
          t,
          a,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && im(t);
      t = t.sibling;
    }
  }
  function Jc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ha(t.child, !1));
          }
          Jc(t);
        }
        t = t.sibling;
      }
  }
  function ju(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ha(t.child, !1), Jc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ju(t), t = t.sibling;
    else Jc(t);
  }
  function um(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ha(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && um(t), t = t.sibling;
  }
  function Ic(t, e, a, l, n, i, u) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (i !== null && Me < i.length) {
          var N = i[Me], O = zr(m);
          (N.view || O.view) && (f = !0);
          var U;
          if (U = (t.flags & 4) === 0)
            if (O.clip) U = !0;
            else {
              U = N.rect;
              var E = O.rect;
              U = U.y !== E.y || U.x !== E.x || U.height !== E.height || U.width !== E.width;
            }
          U && (t.flags |= 4), O.abs ? O = !N.abs : (N = N.rect, O = O.rect, O = N.height !== O.height || N.width !== O.width), O && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && lp(
          m,
          Me === 0 ? a : a + "_" + Me,
          n
        ), f && (t.flags & 4) !== 0 || (pa === null && (pa = []), pa.push(
          m,
          Me === 0 ? l : l + "_" + Me,
          e.memoizedProps
        )), Me++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u ? t.flags |= e.flags & 32 : Ic(
        t,
        e.child,
        a,
        l,
        n,
        i,
        u
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function sm(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var a = t.memoizedProps, l = t.stateNode, n = za(a, l), i = _a(a.default, a.update), u;
        u = t.memoizedState, t.memoizedState = null, l = t;
        var f = t.child;
        Me = 0, n = Ic(
          l,
          f,
          n,
          n,
          i,
          u,
          !1
        ), (t.flags & 4) !== 0 && n && bn(t, a.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && sm(t);
      t = t.sibling;
    }
  }
  var oe = !1, wt = !1, va = !1, $c = !1, cm = typeof WeakSet == "function" ? WeakSet : Set, fe = null, ya = !1, hi = !1, Ru = !1, Fc = !1;
  function n0(t, e, a) {
    if (t = t.containerInfo, Er = Mn, t = df(t), Hs(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var i = n.anchorOffset, u = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break t;
            }
            var f = 0, m = -1, N = -1, O = 0, U = 0, E = t, M = null;
            e: for (; ; ) {
              for (var K; E !== l || i !== 0 && E.nodeType !== 3 || (m = f + i), E !== u || n !== 0 && E.nodeType !== 3 || (N = f + n), E.nodeType === 3 && (f += E.nodeValue.length), (K = E.firstChild) !== null; )
                M = E, E = K;
              for (; ; ) {
                if (E === t) break e;
                if (M === l && ++O === i && (m = f), M === u && ++U === n && (N = f), (K = E.nextSibling) !== null) break;
                E = M, M = E.parentNode;
              }
              E = K;
            }
            l = m === -1 || N === -1 ? null : { start: m, end: N };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Tr = { focusedElem: t, selectionRange: l }, Mn = !1, a = (a & 335544064) === a, fe = e, e = a ? 9270 : 1024; fe !== null; ) {
      if (t = fe, a && (l = t.deletions, l !== null))
        for (i = 0; i < l.length; i++)
          a && Kc(l[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        a && am(t), wu(a);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Kc(l), wu(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && am(t), wu(a);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, fe = l) : (a && im(t), wu(a));
      }
    }
    Ge = null;
  }
  function wu(t) {
    for (; fe !== null; ) {
      var e = fe, a = t, l = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && l !== null) {
            a = void 0, n = l.memoizedProps, l = l.memoizedState;
            var i = e.stateNode;
            try {
              var u = Rl(
                e.type,
                n
              );
              a = i.getSnapshotBeforeUpdate(
                u,
                l
              ), i.__reactInternalSnapshotBeforeUpdate = a;
            } catch (f) {
              Ut(e, e.return, f);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (l = e.stateNode.containerInfo, a = l.nodeType, a === 9)
              Or(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Or(l);
                  break;
                default:
                  l.textContent = "";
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
        case 30:
          a && l !== null && (a = za(
            l.memoizedProps,
            l.stateNode
          ), n = e.memoizedProps, n = _a(n.default, n.update), n !== "none" && fn(
            l,
            a,
            n,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (l = e.sibling, l !== null) {
        l.return = e.return, fe = l;
        break;
      }
      fe = e.return;
    }
  }
  function rm(t, e, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ga(t, a), l & 4 && mi(5, a);
        break;
      case 1:
        if (ga(t, a), l & 4)
          if (t = a.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (u) {
              Ut(a, a.return, u);
            }
          else {
            var n = Rl(
              a.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (u) {
              Ut(
                a,
                a.return,
                u
              );
            }
          }
        l & 64 && Fd(a), l & 512 && ma(a, a.return);
        break;
      case 3:
        if (ga(t, a), l & 64 && (t = a.updateQueue, t !== null)) {
          if (e = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode;
                break;
              case 1:
                e = a.child.stateNode;
            }
          try {
            qf(t, e);
          } catch (u) {
            Ut(a, a.return, u);
          }
        }
        break;
      case 27:
        e === null && l & 4 && em(a);
      case 26:
      case 5:
        ga(t, a), e === null && l & 4 && Gc(a), l & 512 && ma(a, a.return);
        break;
      case 12:
        ga(t, a);
        break;
      case 31:
        ga(t, a), l & 4 && mm(t, a);
        break;
      case 13:
        ga(t, a), l & 4 && pm(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = v0.bind(
          null,
          a
        ), F0(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || oe, !l) {
          var i = e !== null && e.memoizedState !== null || wt;
          e = oe, n = wt, oe = l, (wt = i) && !n ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), ua(
            t,
            a,
            l
          )) : ga(t, a), oe = e, wt = n;
        }
        break;
      case 30:
        ga(t, a), l & 512 && ma(a, a.return);
        break;
      case 7:
        l & 512 && ma(a, a.return);
      default:
        ga(t, a);
    }
  }
  function Wc(t, e) {
    for (t = t.child; t !== null; )
      om(t, e), t = t.sibling;
  }
  function om(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var a = t.stateNode;
          if (e) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var n = t.stateNode, i = t.memoizedProps.style, u = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = u == null || typeof u == "boolean" ? "" : ("" + u).trim();
          }
        } catch (m) {
          Ut(t, t.return, m);
        }
        Pc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Dt = !0;
        } catch (m) {
          Ut(t, t.return, m);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? ap(f, !0) : ap(t.stateNode, !1);
        } catch (m) {
          Ut(t, t.return, m);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Wc(t, e);
        break;
      default:
        Wc(t, e);
    }
  }
  function Pc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var a = t, l = e;
          switch (a.tag) {
            case 4:
              om(a, l);
              break t;
            case 22:
              a.memoizedState === null && Pc(a, l);
              break t;
            default:
              Pc(a, l);
          }
        }
        t = t.sibling;
      }
  }
  function fm(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, fm(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Li(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Zt = null, Oe = !1;
  function na(t, e, a) {
    for (a = a.child; a !== null; )
      dm(t, e, a), a = a.sibling;
  }
  function dm(t, e, a) {
    if (Ue && typeof Ue.onCommitFiberUnmount == "function")
      try {
        Ue.onCommitFiberUnmount(Hn, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        wt || ve(a, e), na(
          t,
          e,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !wt && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        wt || ve(a, e), pi(a);
        var l = Zt, n = Oe;
        rl(a.type) && (Zt = a.stateNode, Oe = !1), na(
          t,
          e,
          a
        ), vp(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Zt = l, Oe = n;
        break;
      case 5:
        wt || ve(a, e), pi(a);
      case 6:
        if (a.tag === 6 && pi(a), l = Zt, n = Oe, Zt = null, na(
          t,
          e,
          a
        ), Zt = l, Oe = n, Zt !== null)
          if (Oe)
            try {
              (Zt.nodeType === 9 ? Zt.body : Zt.nodeName === "HTML" ? Zt.ownerDocument.body : Zt).removeChild(a.stateNode), Dt = !0;
            } catch (i) {
              Ut(
                a,
                e,
                i
              );
            }
          else
            try {
              Zt.removeChild(a.stateNode), Dt = !0;
            } catch (i) {
              Ut(
                a,
                e,
                i
              );
            }
        break;
      case 18:
        Zt !== null && (Oe ? (t = Zt, ep(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), On(t)) : ep(Zt, a.stateNode));
        break;
      case 4:
        l = Zt, n = Oe, Zt = a.stateNode.containerInfo, Oe = !0, na(
          t,
          e,
          a
        ), Zt = l, Oe = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        al(2, a, e), wt || al(4, a, e), na(
          t,
          e,
          a
        );
        break;
      case 1:
        wt || (ve(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && Wd(
          a,
          e,
          l
        )), na(
          t,
          e,
          a
        );
        break;
      case 21:
        na(
          t,
          e,
          a
        );
        break;
      case 22:
        wt = (l = wt) || a.memoizedState !== null, na(
          t,
          e,
          a
        ), wt = l;
        break;
      case 30:
        ve(a, e), na(
          t,
          e,
          a
        );
        break;
      case 7:
        wt || ve(a, e), na(
          t,
          e,
          a
        );
        break;
      default:
        na(
          t,
          e,
          a
        );
    }
  }
  function mm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        On(t);
      } catch (a) {
        Ut(e, e.return, a);
      }
    }
  }
  function pm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        On(t);
      } catch (a) {
        Ut(e, e.return, a);
      }
  }
  function i0(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new cm()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new cm()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ku(t, e) {
    var a = i0(t);
    e.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = y0.bind(null, t, l);
        l.then(n, n);
      }
    });
  }
  function Ce(t, e, a) {
    var l = e.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var i = l[n], u = t, f = e, m = f;
        t: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (rl(m.type)) {
                Zt = m.stateNode, Oe = !1;
                break t;
              }
              break;
            case 5:
              Zt = m.stateNode, Oe = !1;
              break t;
            case 3:
            case 4:
              Zt = m.stateNode.containerInfo, Oe = !0;
              break t;
          }
          m = m.return;
        }
        if (Zt === null) throw Error(o(160));
        dm(u, f, i), Zt = null, Oe = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        hm(e, t, a), e = e.sibling;
  }
  var ia = null;
  function hm(t, e, a) {
    var l = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var i = 0; i < l.length; i++) {
            var u = l[i];
            u.ref.impl = u.nextImpl;
          }
        Ce(e, t, a), Ne(t), n & 4 && (al(3, t, t.return), mi(3, t), al(5, t, t.return));
        break;
      case 1:
        Ce(e, t, a), Ne(t), n & 512 && (wt || l === null || ve(l, l.return)), n & 64 && oe && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        if (i = ia, Ce(e, t, a), Ne(t), n & 512 && (wt || l === null || ve(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null)
                if (oe)
                  t.stateNode = Wm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, a = t.memoizedProps, n = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        l = n.getElementsByTagName("title")[0], (!l || l[qn] || l[de] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = n.createElement(e), n.head.insertBefore(
                          l,
                          n.querySelector("head > title")
                        )), ye(l, e, a), l[de] = t, ce(l), e = l;
                        break t;
                      case "link":
                        if (i = Ep(
                          "link",
                          "href",
                          n
                        ).get(e + (a.href || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (l = i[u], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        l = n.createElement(e), ye(l, e, a), n.head.appendChild(l);
                        break;
                      case "meta":
                        if (i = Ep(
                          "meta",
                          "content",
                          n
                        ).get(e + (a.content || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (l = i[u], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        l = n.createElement(e), ye(l, e, a), n.head.appendChild(l);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    l[de] = t, ce(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                oe || Hr(i, t.type, t.stateNode);
            else
              t.stateNode = Sp(
                i,
                a,
                t.memoizedProps
              );
          else
            n !== a ? (n === null ? (e = l.stateNode, e === null || wt || e.parentNode.removeChild(e)) : n.count--, a === null ? oe || Hr(i, t.type, t.stateNode) : Sp(i, a, t.memoizedProps)) : a === null && t.stateNode !== null && Yc(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Ce(e, t, a), Ne(t), n & 512 && (wt || l === null || ve(l, l.return)), l !== null && n & 4 && Yc(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (i = va, va = !1, Ce(e, t, a), va = i, Ne(t), n & 512 && (wt || l === null || ve(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Zl(e, ""), Dt = !0;
          } catch (O) {
            Ut(t, t.return, O);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Yc(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), n & 1024 && ($c = !0);
        break;
      case 6:
        if (Ce(e, t, a), Ne(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = e, Dt = !0;
          } catch (O) {
            Ut(t, t.return, O);
          }
        }
        break;
      case 3:
        if (Dt = !1, $u = null, i = ia, ia = Ci(e.containerInfo), Ce(e, t, a), ia = i, Ne(t), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            On(e.containerInfo);
          } catch (O) {
            Ut(t, t.return, O);
          }
        $c && ($c = !1, vm(t)), Dt = !1;
        break;
      case 4:
        n = va, va = oe, l = ko(), i = ia, ia = Ci(
          t.stateNode.containerInfo
        ), Ce(e, t, a), Ne(t), ia = i, Dt && hi && (Ru = !0), Dt = l, va = n;
        break;
      case 12:
        Ce(e, t, a), Ne(t);
        break;
      case 31:
        Ce(e, t, a), Ne(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ku(t, e)));
        break;
      case 13:
        Ce(e, t, a), Ne(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Bu = ke()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ku(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, u = l !== null && l.memoizedState !== null;
        var f = oe, m = wt, N = va;
        oe = f || i, va = N || i, wt = m || u, Ce(e, t, a), wt = m, va = N, oe = f, Ne(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || l === null || u || oe || wt || (e = u || wt, a = oe, l = wt, oe = i || oe, wt = e, ll(t, 2), oe = a, wt = l), !i && va || Wc(t, i)), n & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, ku(t, a))));
        break;
      case 19:
        Ce(e, t, a), Ne(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ku(t, e)));
        break;
      case 30:
        n & 512 && (wt || l === null || ve(l, l.return)), n = ko(), i = hi, u = (a & 335544064) === a, f = t.memoizedProps, hi = u && _a(
          f.default,
          f.update
        ) !== "none", Ce(e, t, a), Ne(t), u && l !== null && Dt && (t.flags |= 4), hi = i, Dt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (wt || l === null || ve(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        Ce(e, t, a), Ne(t);
    }
  }
  function Ne(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (tm(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = t.return; n !== null; ) {
          if (qc(n)) {
            var i = n.stateNode;
            l === null ? l = [i] : l.push(i);
          }
          if (Lc(n)) break;
          n = n.return;
        }
        var u = l;
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var f = a.stateNode, m = Vc(t);
            Mu(
              t,
              m,
              f,
              u
            );
            break;
          case 5:
            var N = a.stateNode;
            a.flags & 32 && (Zl(N, ""), a.flags &= -33);
            var O = Vc(t);
            Mu(
              t,
              O,
              N,
              u
            );
            break;
          case 3:
          case 4:
            var U = a.stateNode.containerInfo, E = Vc(t);
            Xc(
              t,
              E,
              U,
              u
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (M) {
        Ut(t, t.return, M);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function vm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        vm(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Mn = !0, e.reset(), Mn = !1), t = t.sibling;
      }
  }
  function dn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        ym(e, t), e = e.sibling;
    else sm(e);
  }
  function ym(t, e) {
    var a = t.alternate;
    if (a === null) Qc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Fc = ya = !1, lm(), dn(e, t), !ya && !Ru) {
            if (t = pa, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                a = t[l];
                var n = t[l + 1];
                np(a, t[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Fc = !0;
          }
          pa = null;
          break;
        case 5:
          dn(e, t);
          break;
        case 4:
          l = ya, ya = !1, dn(e, t), ya && (Ru = !0), ya = l;
          break;
        case 22:
          t.memoizedState === null && (a.memoizedState !== null ? Qc(t, !1) : dn(e, t));
          break;
        case 30:
          l = ya, n = lm(), ya = !1, dn(e, t), ya && (t.flags |= 4);
          var i = t.memoizedProps, u = t.stateNode;
          e = za(i, u), u = za(a.memoizedProps, u);
          var f = _a(i.default, i.update);
          f === "none" ? e = !1 : (i = a.memoizedState, a.memoizedState = null, a = t.child, Me = 0, e = Ic(
            t,
            a,
            e,
            u,
            f,
            i,
            !0
          ), Me !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (bn(
            t,
            t.memoizedProps.onUpdate
          ), pa = n) : n !== null && (n.push.apply(n, pa), pa = n), ya = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          dn(e, t);
      }
  }
  function ga(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        rm(t, e.alternate, e), e = e.sibling;
  }
  function ll(t, e) {
    for (t = t.child; t !== null; ) {
      var a = t, l = e;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          al(4, a, a.return), ll(
            a,
            l
          );
          break;
        case 1:
          ve(a, a.return);
          var n = a.stateNode;
          typeof n.componentWillUnmount == "function" && Wd(
            a,
            a.return,
            n
          ), ll(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && vp(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          ve(a, a.return), a.tag !== 5 && a.tag !== 27 || pi(a), ll(
            a,
            l
          );
          break;
        case 6:
          pi(a);
          break;
        case 26:
          ve(a, a.return), n = a.stateNode, a.memoizedState !== null || n === null || wt || n.parentNode.removeChild(n), ll(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && ll(
            a,
            l
          );
          break;
        case 30:
          ve(a, a.return), ll(
            a,
            l
          );
          break;
        case 7:
          ve(a, a.return);
        default:
          ll(
            a,
            l
          );
      }
      t = t.sibling;
    }
  }
  function ua(t, e, a) {
    for (a = (e.subtreeFlags & 8772) !== 0 ? a : a & -2, e = e.child; e !== null; ) {
      var l = e.alternate, n = t, i = e, u = i.flags, f = (a & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          ua(
            n,
            i,
            a
          ), mi(4, i);
          break;
        case 1:
          if (ua(
            n,
            i,
            a
          ), l = i, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (O) {
              Ut(l, l.return, O);
            }
          if (l = i, n = l.updateQueue, n !== null) {
            var m = l.stateNode;
            try {
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  Lf(N[n], m);
            } catch (O) {
              Ut(l, l.return, O);
            }
          }
          f && u & 64 && Fd(i), ma(i, i.return);
          break;
        case 27:
          (a & 2) !== 0 && em(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Pd(i), ua(
            n,
            i,
            a
          ), f && l === null && u & 4 && Gc(i), ma(i, i.return);
          break;
        case 6:
          Pd(i);
          break;
        case 26:
          m = i.stateNode, i.memoizedState !== null || m === null || oe || Hr(
            Ci(m.ownerDocument),
            i.type,
            m
          ), ua(
            n,
            i,
            a
          ), f && l === null && u & 4 && Gc(i), ma(i, i.return);
          break;
        case 12:
          ua(
            n,
            i,
            a
          );
          break;
        case 31:
          ua(
            n,
            i,
            a
          ), f && u & 4 && mm(n, i);
          break;
        case 13:
          ua(
            n,
            i,
            a
          ), f && u & 4 && pm(n, i);
          break;
        case 22:
          i.memoizedState === null && ua(
            n,
            i,
            a
          ), ma(i, i.return);
          break;
        case 30:
          ua(
            n,
            i,
            a
          ), ma(i, i.return);
          break;
        case 7:
          ma(i, i.return);
        default:
          ua(
            n,
            i,
            a
          );
      }
      e = e.sibling;
    }
  }
  function tr(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Pn(a));
  }
  function er(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Pn(t));
  }
  function We(t, e, a, l) {
    var n = (a & 335544064) === a;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        gm(
          t,
          e,
          a,
          l
        ), e = e.sibling;
    else n && um(e);
  }
  function gm(t, e, a, l) {
    var n = (a & 335544064) === a;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && ju(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        We(
          t,
          e,
          a,
          l
        ), i & 2048 && mi(9, e);
        break;
      case 1:
        We(
          t,
          e,
          a,
          l
        );
        break;
      case 3:
        We(
          t,
          e,
          a,
          l
        ), n && Fc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Pn(i)));
        break;
      case 12:
        if (i & 2048) {
          We(
            t,
            e,
            a,
            l
          ), i = e.stateNode;
          try {
            var u = e.memoizedProps, f = u.id, m = u.onPostCommit;
            typeof m == "function" && m(
              f,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (N) {
            Ut(e, e.return, N);
          }
        } else
          We(
            t,
            e,
            a,
            l
          );
        break;
      case 31:
        We(
          t,
          e,
          a,
          l
        );
        break;
      case 13:
        We(
          t,
          e,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, f = e.alternate, e.memoizedState !== null ? (n && f !== null && f.memoizedState === null && ju(f), u._visibility & 2 ? We(
          t,
          e,
          a,
          l
        ) : vi(
          t,
          e
        )) : (n && f !== null && f.memoizedState !== null && ju(e), u._visibility & 2 ? We(
          t,
          e,
          a,
          l
        ) : (u._visibility |= 2, mn(
          t,
          e,
          a,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && tr(f, e);
        break;
      case 24:
        We(
          t,
          e,
          a,
          l
        ), i & 2048 && er(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (ha(i.child, !0), ha(e.child, !0))), We(
          t,
          e,
          a,
          l
        );
        break;
      default:
        We(
          t,
          e,
          a,
          l
        );
    }
  }
  function mn(t, e, a, l, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, u = e, f = a, m = l, N = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          mn(
            i,
            u,
            f,
            m,
            n
          ), mi(8, u);
          break;
        case 23:
          break;
        case 22:
          var O = u.stateNode;
          u.memoizedState !== null ? O._visibility & 2 ? mn(
            i,
            u,
            f,
            m,
            n
          ) : vi(
            i,
            u
          ) : (O._visibility |= 2, mn(
            i,
            u,
            f,
            m,
            n
          )), n && N & 2048 && tr(
            u.alternate,
            u
          );
          break;
        case 24:
          mn(
            i,
            u,
            f,
            m,
            n
          ), n && N & 2048 && er(u.alternate, u);
          break;
        default:
          mn(
            i,
            u,
            f,
            m,
            n
          );
      }
      e = e.sibling;
    }
  }
  function vi(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t, l = e, n = l.flags;
        switch (l.tag) {
          case 22:
            vi(a, l), n & 2048 && tr(
              l.alternate,
              l
            );
            break;
          case 24:
            vi(a, l), n & 2048 && er(l.alternate, l);
            break;
          default:
            vi(a, l);
        }
        e = e.sibling;
      }
  }
  var wl = 8192;
  function kl(t, e, a) {
    if (t.subtreeFlags & wl)
      for (t = t.child; t !== null; )
        bm(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function bm(t, e, a) {
    switch (t.tag) {
      case 26:
        kl(
          t,
          e,
          a
        ), t.flags & wl && (t.memoizedState !== null ? fy(
          a,
          ia,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Ap(a, t)));
        break;
      case 5:
        kl(
          t,
          e,
          a
        ), t.flags & wl && (t = t.stateNode, (e & 335544128) === e && Ap(a, t));
        break;
      case 3:
      case 4:
        var l = ia;
        ia = Ci(t.stateNode.containerInfo), kl(
          t,
          e,
          a
        ), ia = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = wl, wl = 16777216, kl(
          t,
          e,
          a
        ), wl = l) : kl(
          t,
          e,
          a
        ));
        break;
      case 30:
        if ((t.flags & wl) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Ge === null && (Ge = /* @__PURE__ */ new Map()), Ge.set(l, n);
        }
        kl(
          t,
          e,
          a
        );
        break;
      default:
        kl(
          t,
          e,
          a
        );
    }
  }
  function xm(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function yi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          fe = l, Em(
            l,
            t
          );
        }
      xm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Sm(t), t = t.sibling;
  }
  function Sm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        yi(t), t.flags & 2048 && al(9, t, t.return);
        break;
      case 3:
        yi(t);
        break;
      case 12:
        yi(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Uu(t)) : yi(t);
        break;
      default:
        yi(t);
    }
  }
  function Uu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          fe = l, Em(
            l,
            t
          );
        }
      xm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          al(8, e, e.return), Uu(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, Uu(e));
          break;
        default:
          Uu(e);
      }
      t = t.sibling;
    }
  }
  function Em(t, e) {
    for (; fe !== null; ) {
      var a = fe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          al(8, a, e);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Pn(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, fe = l;
      else
        t: for (a = t; fe !== null; ) {
          l = fe;
          var n = l.sibling, i = l.return;
          if (fm(l), l === a) {
            fe = null;
            break t;
          }
          if (n !== null) {
            n.return = i, fe = n;
            break t;
          }
          fe = i;
        }
    }
  }
  var u0 = {
    getCacheForType: function(t) {
      var e = me(ee), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return me(ee).controller.signal;
    }
  }, s0 = typeof WeakMap == "function" ? WeakMap : Map, jt = 0, Gt = null, Et = null, Ct = 0, kt = 0, Ye = null, nl = !1, pn = !1, ar = !1, Ha = 0, Ft = 0, il = 0, Ul = 0, Hu = 0, Ve = 0, hn = 0, gi = null, De = null, lr = !1, Bu = 0, Tm = 0, Lu = 1 / 0, qu = null, ul = null, Kt = 0, sa = null, Hl = null, ba = 0, nr = 0, ir = null, Cm = null, vn = null, yn = null, gn = null, bi = 0, Gu = null;
  function Xe() {
    return (jt & 2) !== 0 && Ct !== 0 ? Ct & -Ct : X.T !== null ? hr() : Ao();
  }
  function Nm() {
    if (Ve === 0)
      if ((Ct & 536870912) === 0 || St) {
        var t = ki;
        ki <<= 1, (ki & 3932160) === 0 && (ki = 262144), Ve = t;
      } else Ve = 536870912;
    return t = pe.current, t !== null && (t.flags |= 32), Ve;
  }
  function bn(t, e) {
    if (e != null) {
      var a = t.stateNode, l = a.ref;
      l === null && (l = a.ref = ip(
        za(t.memoizedProps, a)
      )), yn === null && (yn = []), yn.push(e.bind(null, l));
    }
  }
  function je(t, e, a) {
    (t === Gt && (kt === 2 || kt === 9) || t.cancelPendingCommit !== null) && (xn(t, 0), sl(
      t,
      Ct,
      Ve,
      !1
    )), Ln(t, a), ((jt & 2) === 0 || t !== Gt) && (t === Gt && ((jt & 2) === 0 && (Ul |= a), Ft === 4 && sl(
      t,
      Ct,
      Ve,
      !1
    )), xa(t));
  }
  function Am(t, e, a) {
    if ((jt & 6) !== 0) throw Error(o(327));
    var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Bn(t, e), n = l ? o0(t, e) : sr(t, e, !0), i = l;
    do {
      if (n === 0) {
        pn && !l && sl(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, i && !c0(a)) {
          n = sr(t, e, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var u = 0;
          else
            u = t.pendingLanes & -536870913, u = u !== 0 ? u : u & 536870912 ? 536870912 : 0;
          if (u !== 0) {
            e = u;
            t: {
              var f = t;
              n = gi;
              var m = f.current.memoizedState.isDehydrated;
              if (m && (xn(f, u).flags |= 256), u = sr(
                f,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (ar && !m) {
                  f.errorRecoveryDisabledLanes |= i, Ul |= i, n = 4;
                  break t;
                }
                i = De, De = n, i !== null && (De === null ? De = i : De.push.apply(
                  De,
                  i
                ));
              }
              n = u;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          xn(t, 0), sl(t, e, 0, !0);
          break;
        }
        t: {
          switch (l = t, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              sl(
                l,
                e,
                Ve,
                !nl
              );
              break t;
            case 2:
              De = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = Bu + 300 - ke(), 10 < n)) {
            if (sl(
              l,
              e,
              Ve,
              !nl
            ), Hi(l, 0, !0) !== 0) break t;
            ba = e, l.timeoutHandle = Ar(
              zm.bind(
                null,
                l,
                a,
                De,
                qu,
                lr,
                e,
                Ve,
                Ul,
                hn,
                nl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          zm(
            l,
            a,
            De,
            qu,
            lr,
            e,
            Ve,
            Ul,
            hn,
            nl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    xa(t);
  }
  function zm(t, e, a, l, n, i, u, f, m, N, O, U, E, M) {
    t.timeoutHandle = -1;
    var K = e.subtreeFlags, lt = (i & 335544064) === i;
    if (U = null, (lt || K & 8192 || (K & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: oa
    }, Ge = null, bm(
      e,
      i,
      U
    ), lt && (K = U, lt = t.containerInfo, lt = (lt.nodeType === 9 ? lt : lt.ownerDocument).__reactViewTransition, lt != null && (K.count++, K.waitingForViewTransition = !0, K = zi.bind(K), lt.finished.then(K, K))), K = (i & 62914560) === i ? Bu - ke() : (i & 4194048) === i ? Tm - ke() : 0, K = dy(
      U,
      K
    ), K !== null)) {
      ba = i, t.cancelPendingCommit = K(
        km.bind(
          null,
          t,
          e,
          i,
          a,
          l,
          n,
          u,
          f,
          m,
          N,
          O,
          U,
          null,
          E,
          M
        )
      ), sl(t, i, u, !N);
      return;
    }
    km(
      t,
      e,
      i,
      a,
      l,
      n,
      u,
      f,
      m,
      N,
      O,
      U
    );
  }
  function c0(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Le(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = e.child, e.subtreeFlags & 16384 && a !== null)
        a.return = e, e = a;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function sl(t, e, a, l) {
    e = So(t, e), e &= ~Hu, e &= ~Ul, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - He(n), u = 1 << i;
      l[i] = -1, n &= ~u;
    }
    a !== 0 && To(t, a, e);
  }
  function Yu() {
    return (jt & 6) === 0 ? (xi(0), !1) : !0;
  }
  function ur() {
    if (Et !== null) {
      if (kt === 0)
        var t = Et.return;
      else
        t = Et, Da = Cl = null, pc(t), un = null, ai = 0, t = Et;
      for (; t !== null; )
        $d(t.alternate, t), t = t.return;
      Et = null;
    }
  }
  function xn(t, e) {
    var a = t.timeoutHandle;
    return a !== -1 && (t.timeoutHandle = -1, j0(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), ba = 0, ur(), Gt = t, Et = a = Ma(t.current, null), Ct = e, kt = 0, Ye = null, nl = !1, pn = Bn(t, e), ar = !1, hn = Ve = Hu = Ul = il = Ft = 0, De = gi = null, lr = !1, Ha = So(t, e), $i(), a;
  }
  function _m(t, e) {
    bt = null, X.H = Su, e === nn || e === su ? (e = kf(), kt = 3) : e === ec ? (e = kf(), kt = 4) : kt = e === Mc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ye = e, Et === null && (Ft = 1, Eu(
      t,
      Je(e, t.current)
    ));
  }
  function Mm() {
    var t = pe.current;
    return t === null ? !0 : (Ct & 4194048) === Ct ? xe === null : (Ct & 62914560) === Ct || (Ct & 536870912) !== 0 ? t === xe : !1;
  }
  function Om() {
    var t = X.H;
    return X.H = Su, t === null ? Su : t;
  }
  function Dm() {
    var t = X.A;
    return X.A = u0, t;
  }
  function Vu() {
    Ft = 4, nl || (Ct & 4194048) !== Ct && pe.current !== null || (pn = !0), (il & 134217727) === 0 && (Ul & 134217727) === 0 || Gt === null || sl(
      Gt,
      Ct,
      Ve,
      !1
    );
  }
  function sr(t, e, a) {
    var l = jt;
    jt |= 2;
    var n = Om(), i = Dm();
    (Gt !== t || Ct !== e) && (qu = null, xn(t, e)), e = !1;
    var u = Ft;
    t: do
      try {
        if (kt !== 0 && Et !== null) {
          var f = Et, m = Ye;
          switch (kt) {
            case 8:
              ur(), u = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              pe.current === null && (e = !0);
              var N = kt;
              if (kt = 0, Ye = null, Sn(t, f, m, N), a && pn) {
                u = 0;
                break t;
              }
              break;
            default:
              N = kt, kt = 0, Ye = null, Sn(t, f, m, N);
          }
        }
        r0(), u = Ft;
        break;
      } catch (O) {
        _m(t, O);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Da = Cl = null, jt = l, X.H = n, X.A = i, Et === null && (Gt = null, Ct = 0, $i()), u;
  }
  function r0() {
    for (; Et !== null; ) jm(Et);
  }
  function o0(t, e) {
    var a = jt;
    jt |= 2;
    var l = Om(), n = Dm();
    Gt !== t || Ct !== e ? (qu = null, Lu = ke() + 500, xn(t, e)) : pn = Bn(
      t,
      e
    );
    t: do
      try {
        if (kt !== 0 && Et !== null) {
          e = Et;
          var i = Ye;
          e: switch (kt) {
            case 1:
              kt = 0, Ye = null, Sn(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Rf(i)) {
                kt = 0, Ye = null, Rm(e);
                break;
              }
              e = function() {
                kt !== 2 && kt !== 9 || Gt !== t || (kt = 7), xa(t);
              }, i.then(e, e);
              break t;
            case 3:
              kt = 7;
              break t;
            case 4:
              kt = 5;
              break t;
            case 7:
              Rf(i) ? (kt = 0, Ye = null, Rm(e)) : (kt = 0, Ye = null, Sn(t, e, i, 7));
              break;
            case 5:
              var u = null;
              switch (Et.tag) {
                case 26:
                  u = Et.memoizedState;
                case 5:
                case 27:
                  var f = Et;
                  if (u ? Cp(u) : f.stateNode.complete) {
                    kt = 0, Ye = null;
                    var m = f.sibling;
                    if (m !== null) Et = m;
                    else {
                      var N = f.return;
                      N !== null ? (Et = N, Xu(N)) : Et = null;
                    }
                    break e;
                  }
              }
              kt = 0, Ye = null, Sn(t, e, i, 5);
              break;
            case 6:
              kt = 0, Ye = null, Sn(t, e, i, 6);
              break;
            case 8:
              ur(), Ft = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        f0();
        break;
      } catch (O) {
        _m(t, O);
      }
    while (!0);
    return Da = Cl = null, X.H = l, X.A = n, jt = a, Et !== null ? 0 : (Gt = null, Ct = 0, $i(), Ft);
  }
  function f0() {
    for (; Et !== null && !_h(); )
      jm(Et);
  }
  function jm(t) {
    var e = Jd(t.alternate, t, Ha);
    t.memoizedProps = t.pendingProps, e === null ? Xu(t) : Et = e;
  }
  function Rm(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Gd(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Ct
        );
        break;
      case 11:
        e = Gd(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Ct
        );
        break;
      case 5:
        pc(e);
        var l = e;
        l === re && (St ? (au(l), l.tag === 5 && l.stateNode != null && (Yt = l.stateNode)) : (au(l), St = !0));
      default:
        $d(a, e), e = Et = Ef(e, Ha), e = Jd(a, e, Ha);
    }
    t.memoizedProps = t.pendingProps, e === null ? Xu(t) : Et = e;
  }
  function Sn(t, e, a, l) {
    Da = Cl = null, pc(e), un = null, ai = 0;
    var n = e.return;
    try {
      if (Wv(
        t,
        n,
        e,
        a,
        Ct
      )) {
        Ft = 1, Eu(
          t,
          Je(a, t.current)
        ), Et = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Et = n, i;
      Ft = 1, Eu(
        t,
        Je(a, t.current)
      ), Et = null;
      return;
    }
    e.flags & 32768 ? (St || l === 1 ? t = !0 : pn || (Ct & 536870912) !== 0 ? t = !1 : (nl = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = pe.current, l !== null && l.tag === 13 && (l.flags |= 16384))), wm(e, t)) : Xu(e);
  }
  function Xu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        wm(
          e,
          nl
        );
        return;
      }
      t = e.return;
      var a = a0(
        e.alternate,
        e,
        Ha
      );
      if (a !== null) {
        Et = a;
        return;
      }
      if (e = e.sibling, e !== null) {
        Et = e;
        return;
      }
      Et = e = t;
    } while (e !== null);
    Ft === 0 && (Ft = 5);
  }
  function wm(t, e) {
    do {
      var a = l0(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, Et = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        Et = t;
        return;
      }
      Et = t = a;
    } while (t !== null);
    Ft = 6, Et = null;
  }
  function km(t, e, a, l, n, i, u, f, m, N, O, U) {
    t.cancelPendingCommit = null;
    do
      Qu();
    while (Kt !== 0);
    if ((jt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Gt && (Et = Gt = null, Ct = 0), Hl = e, sa = t, ba = a, ir = n, Cm = l, d0(
        t,
        e,
        a,
        u,
        f,
        m,
        U
      );
    }
  }
  function d0(t, e, a, l, n, i, u) {
    var f = e.lanes | e.childLanes;
    if (nr = f, f |= Ys, Bh(
      t,
      a,
      f,
      l,
      n,
      i
    ), yn = null, (a & 335544064) === a ? (gn = qv(t), l = 10262) : (gn = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, g0(Ri, function() {
      return fr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Ou = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = X.T, X.T = null, n = tt.p, tt.p = 2, i = jt, jt |= 4;
      try {
        n0(t, e, a);
      } finally {
        jt = i, tt.p = n, X.T = l;
      }
    }
    Kt = 1, Ou ? vn = B0(
      u,
      t.containerInfo,
      gn,
      cr,
      rr,
      p0,
      or,
      fr,
      m0
    ) : (cr(), rr(), or());
  }
  function m0(t) {
    if (Kt !== 0) {
      var e = sa.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function p0() {
    Kt === 3 && (Kt = 0, ym(Hl, sa), Kt = 4);
  }
  function cr() {
    if (Kt === 1) {
      Kt = 0;
      var t = sa, e = Hl, a = ba, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = X.T, X.T = null;
        var n = tt.p;
        tt.p = 2;
        var i = jt;
        jt |= 4;
        try {
          hi = Ru = !1, hm(e, t, a), a = Tr;
          var u = df(t.containerInfo), f = a.focusedElem, m = a.selectionRange;
          if (u !== f && f && f.ownerDocument && ff(
            f.ownerDocument.documentElement,
            f
          )) {
            if (m !== null && Hs(f)) {
              var N = m.start, O = m.end;
              if (O === void 0 && (O = N), "selectionStart" in f)
                f.selectionStart = N, f.selectionEnd = Math.min(
                  O,
                  f.value.length
                );
              else {
                var U = f.ownerDocument || document, E = U && U.defaultView || window;
                if (E.getSelection) {
                  var M = E.getSelection(), K = f.textContent.length, lt = Math.min(m.start, K), xt = m.end === void 0 ? lt : Math.min(m.end, K);
                  !M.extend && lt > xt && (u = xt, xt = lt, lt = u);
                  var C = of(
                    f,
                    lt
                  ), b = of(
                    f,
                    xt
                  );
                  if (C && b && (M.rangeCount !== 1 || M.anchorNode !== C.node || M.anchorOffset !== C.offset || M.focusNode !== b.node || M.focusOffset !== b.offset)) {
                    var z = U.createRange();
                    z.setStart(C.node, C.offset), M.removeAllRanges(), lt > xt ? (M.addRange(z), M.extend(b.node, b.offset)) : (z.setEnd(b.node, b.offset), M.addRange(z));
                  }
                }
              }
            }
            for (U = [], M = f; M = M.parentNode; )
              M.nodeType === 1 && U.push({
                element: M,
                left: M.scrollLeft,
                top: M.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < U.length; f++) {
              var w = U[f];
              w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
            }
          }
          Mn = !!Er, Tr = Er = null;
        } finally {
          jt = i, tt.p = n, X.T = l;
        }
      }
      t.current = e, Kt = 2;
    }
  }
  function rr() {
    if (Kt === 2) {
      Kt = 0;
      var t = sa, e = Hl, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = X.T, X.T = null;
        var l = tt.p;
        tt.p = 2;
        var n = jt;
        jt |= 4;
        try {
          rm(t, e.alternate, e);
        } finally {
          jt = n, tt.p = l, X.T = a;
        }
      }
      Kt = 3;
    }
  }
  function or() {
    if (Kt === 4 || Kt === 3) {
      Kt = 0;
      var t = vn;
      vn = null, Mh();
      var e = sa, a = Hl, l = ba, n = Cm, i = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & i) !== 0 || (a.flags & i) !== 0 ? Kt = 5 : (Kt = 0, Hl = sa = null, Um(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (ul = null), bs(l), a = a.stateNode, Ue && typeof Ue.onCommitFiberRoot == "function")
        try {
          Ue.onCommitFiberRoot(
            Hn,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        a = X.T, i = tt.p, tt.p = 2, X.T = null;
        try {
          for (var u = e.onRecoverableError, f = 0; f < n.length; f++) {
            var m = n[f];
            u(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          X.T = a, tt.p = i;
        }
      }
      if (n = yn, u = gn, gn = null, n !== null && (yn = null, u === null && (u = []), t !== null))
        for (m = 0; m < n.length; m++)
          a = (0, n[m])(
            u
          ), a !== void 0 && t.finished.finally(a);
      (ba & 3) !== 0 && Qu(), xa(e), i = e.pendingLanes, (l & 261930) !== 0 && (i & 42) !== 0 ? e === Gu ? bi++ : (bi = 0, Gu = e) : (bi = 0, Gu = null), xi(0);
    }
  }
  function Um(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Pn(e)));
  }
  function Qu() {
    return vn !== null && (vn.skipTransition(), vn = null), cr(), rr(), or(), fr();
  }
  function fr() {
    if (Kt !== 5) return !1;
    var t = sa, e = nr;
    nr = 0;
    var a = bs(ba), l = X.T, n = tt.p;
    try {
      tt.p = 32 > a ? 32 : a, X.T = null, a = ir, ir = null;
      var i = sa, u = ba;
      if (Kt = 0, Hl = sa = null, ba = 0, (jt & 6) !== 0) throw Error(o(331));
      var f = jt;
      if (jt |= 4, Sm(i.current), gm(
        i,
        i.current,
        u,
        a
      ), jt = f, xi(0, !1), Ue && typeof Ue.onPostCommitFiberRoot == "function")
        try {
          Ue.onPostCommitFiberRoot(Hn, i);
        } catch {
        }
      return !0;
    } finally {
      tt.p = n, X.T = l, Um(t, e);
    }
  }
  function Hm(t, e, a) {
    e = Je(a, e), e = _c(t.stateNode, e, 2), t = Wa(t, e, 2), t !== null && (Ln(t, 2), xa(t));
  }
  function Ut(t, e, a) {
    if (t.tag === 3)
      Hm(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Hm(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (ul === null || !ul.has(l))) {
            t = Je(a, t), a = Rd(2), l = Wa(e, a, 2), l !== null && (wd(
              a,
              l,
              e,
              t
            ), Ln(l, 2), xa(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function dr(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new s0();
      var n = /* @__PURE__ */ new Set();
      l.set(e, n);
    } else
      n = l.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(e, n));
    n.has(a) || (ar = !0, n.add(a), t = h0.bind(null, t, e, a), e.then(t, t));
  }
  function h0(t, e, a) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, Gt === t && (Ct & a) === a && ((Ft === 4 || Ft === 3 && (Ct & 62914560) === Ct && 300 > ke() - Bu) && (jt & 2) === 0 ? xn(t, 0) : Hu |= a, hn === Ct && (hn = 0)), xa(t);
  }
  function Bm(t, e) {
    e === 0 && (e = Eo()), t = Sl(t, e), t !== null && (Ln(t, e), xa(t));
  }
  function v0(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), Bm(t, a);
  }
  function y0(t, e) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, n = t.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(e), Bm(t, a);
  }
  function g0(t, e) {
    return hs(t, e);
  }
  var En = null, Tn = null, mr = !1, Zu = !1, pr = !1, cl = 0;
  function xa(t) {
    t !== Tn && t.next === null && (Tn === null ? En = Tn = t : Tn = Tn.next = t), Zu = !0, mr || (mr = !0, x0());
  }
  function xi(t, e) {
    if (!pr && Zu) {
      pr = !0;
      do
        for (var a = !1, l = En; l !== null; ) {
          if (t !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var u = l.suspendedLanes, f = l.pingedLanes;
              i = (1 << 31 - He(42 | t) + 1) - 1, i &= n & ~(u & ~f), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (a = !0, Ym(l, i));
          } else
            i = Ct, i = Hi(
              l,
              l === Gt ? i : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (i & 3) === 0 || Bn(l, i) || (a = !0, Ym(l, i));
          l = l.next;
        }
      while (a);
      pr = !1;
    }
  }
  function b0() {
    Lm();
  }
  function Lm() {
    Zu = mr = !1;
    var t = 0;
    cl !== 0 && D0() && (t = cl);
    for (var e = ke(), a = null, l = En; l !== null; ) {
      var n = l.next, i = qm(l, e);
      i === 0 ? (l.next = null, a === null ? En = n : a.next = n, n === null && (Tn = a)) : (a = l, (t !== 0 || (i & 3) !== 0) && (Zu = !0)), l = n;
    }
    Kt !== 0 && Kt !== 5 || xi(t), cl !== 0 && (cl = 0);
  }
  function qm(t, e) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var u = 31 - He(i), f = 1 << u, m = n[u];
      m === -1 ? ((f & a) === 0 || (f & l) !== 0) && (n[u] = Hh(f, e)) : m <= e && (t.expiredLanes |= f), i &= ~f;
    }
    if (e = Gt, a = Ct, a = Hi(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, a === 0 || t === e && (kt === 2 || kt === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && vs(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || Bn(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (l !== null && vs(l), bs(a)) {
        case 2:
        case 8:
          a = bo;
          break;
        case 32:
          a = Ri;
          break;
        case 268435456:
          a = xo;
          break;
        default:
          a = Ri;
      }
      return l = Gm.bind(null, t), a = hs(a, l), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return l !== null && l !== null && vs(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Gm(t, e) {
    if (Kt !== 0 && Kt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (Qu() && t.callbackNode !== a)
      return null;
    var l = Ct;
    return l = Hi(
      t,
      t === Gt ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (Am(t, l, e), qm(t, ke()), t.callbackNode != null && t.callbackNode === a ? Gm.bind(null, t) : null);
  }
  function Ym(t, e) {
    if (Qu()) return null;
    Am(t, e, !0);
  }
  function x0() {
    R0(function() {
      (jt & 6) !== 0 ? hs(
        go,
        b0
      ) : Lm();
    });
  }
  function hr() {
    if (cl === 0) {
      var t = zl;
      t === 0 && (t = wi, wi <<= 1, (wi & 261888) === 0 && (wi = 256)), cl = t;
    }
    return cl;
  }
  function Vm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Yi(t);
  }
  function S0(t, e, a, l, n) {
    if (e === "submit" && a && a.stateNode === n) {
      var i = Vm(
        (n[ze] || null).action
      ), u = l.submitter;
      u && (e = (e = u[ze] || null) ? Vm(e.formAction) : u.getAttribute("formAction"), e !== null && (i = e, u = null));
      var f = new Zi(
        "action",
        "action",
        null,
        l,
        n
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (cl !== 0) {
                  var m = new FormData(n, u);
                  Tc(
                    a,
                    {
                      pending: !0,
                      data: m,
                      method: n.method,
                      action: i
                    },
                    null,
                    m
                  );
                }
              } else
                typeof i == "function" && (f.preventDefault(), m = new FormData(n, u), Tc(
                  a,
                  {
                    pending: !0,
                    data: m,
                    method: n.method,
                    action: i
                  },
                  i,
                  m
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var vr = 0; vr < Gs.length; vr++) {
    var yr = Gs[vr], E0 = yr.toLowerCase(), T0 = yr[0].toUpperCase() + yr.slice(1);
    la(
      E0,
      "on" + T0
    );
  }
  la(hf, "onAnimationEnd"), la(vf, "onAnimationIteration"), la(yf, "onAnimationStart"), la("dblclick", "onDoubleClick"), la("focusin", "onFocus"), la("focusout", "onBlur"), la(jv, "onTransitionRun"), la(Rv, "onTransitionStart"), la(wv, "onTransitionCancel"), la(gf, "onTransitionEnd"), Xl("onMouseEnter", ["mouseout", "mouseover"]), Xl("onMouseLeave", ["mouseout", "mouseover"]), Xl("onPointerEnter", ["pointerout", "pointerover"]), Xl("onPointerLeave", ["pointerout", "pointerover"]), gl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), gl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), gl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), gl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), gl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), gl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Si = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), C0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Si)
  );
  function Xm(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a], n = l.event;
      l = l.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var u = l.length - 1; 0 <= u; u--) {
            var f = l[u], m = f.instance, N = f.currentTarget;
            if (f = f.listener, m !== i && n.isPropagationStopped())
              break t;
            i = f, n.currentTarget = N;
            try {
              i(n);
            } catch (O) {
              Ii(O);
            }
            n.currentTarget = null, i = m;
          }
        else
          for (u = 0; u < l.length; u++) {
            if (f = l[u], m = f.instance, N = f.currentTarget, f = f.listener, m !== i && n.isPropagationStopped())
              break t;
            i = f, n.currentTarget = N;
            try {
              i(n);
            } catch (O) {
              Ii(O);
            }
            n.currentTarget = null, i = m;
          }
      }
    }
  }
  function Tt(t, e) {
    var a = e[_o];
    a === void 0 && (a = e[_o] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (Qm(e, t, 2, !1), a.add(l));
  }
  function gr(t, e, a) {
    var l = 0;
    e && (l |= 4), Qm(
      a,
      t,
      l,
      e
    );
  }
  var Ku = "_reactListening" + Math.random().toString(36).slice(2);
  function br(t) {
    if (!t[Ku]) {
      t[Ku] = !0, Do.forEach(function(a) {
        a !== "selectionchange" && (C0.has(a) || gr(a, !1, t), gr(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ku] || (e[Ku] = !0, gr("selectionchange", !1, e));
    }
  }
  function Qm(t, e, a, l) {
    switch (wp(e)) {
      case 2:
        var n = vy;
        break;
      case 8:
        n = yy;
        break;
      default:
        n = Lr;
    }
    a = n.bind(
      null,
      e,
      a,
      t
    ), n = void 0, !zs || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), l ? n !== void 0 ? t.addEventListener(e, a, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, a, !0) : n !== void 0 ? t.addEventListener(e, a, {
      passive: n
    }) : t.addEventListener(e, a, !1);
  }
  function xr(t, e, a, l, n) {
    var i = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var u = l.tag;
        if (u === 3 || u === 4) {
          var f = l.stateNode.containerInfo;
          if (f === n) break;
          if (u === 4)
            for (u = l.return; u !== null; ) {
              var m = u.tag;
              if ((m === 3 || m === 4) && u.stateNode.containerInfo === n)
                return;
              u = u.return;
            }
          for (; f !== null; ) {
            if (u = yl(f), u === null) return;
            if (m = u.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              l = i = u;
              continue t;
            }
            f = f.parentNode;
          }
        }
        l = l.return;
      }
    Xo(function() {
      var N = i, O = Ns(a), U = [];
      t: {
        var E = bf.get(t);
        if (E !== void 0) {
          var M = Zi, K = t;
          switch (t) {
            case "keypress":
              if (Xi(a) === 0) break t;
            case "keydown":
            case "keyup":
              M = cv;
              break;
            case "focusin":
              K = "focus", M = Ds;
              break;
            case "focusout":
              K = "blur", M = Ds;
              break;
            case "beforeblur":
            case "afterblur":
              M = Ds;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              M = Ko;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              M = $h;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              M = mv;
              break;
            case hf:
            case vf:
            case yf:
              M = Ph;
              break;
            case gf:
              M = hv;
              break;
            case "scroll":
            case "scrollend":
              M = Jh;
              break;
            case "wheel":
              M = yv;
              break;
            case "copy":
            case "cut":
            case "paste":
              M = ev;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              M = Io;
              break;
            case "submit":
              M = fv;
              break;
            case "toggle":
            case "beforetoggle":
              M = bv;
          }
          var lt = (e & 4) !== 0, xt = !lt && (t === "scroll" || t === "scrollend"), C = lt ? E !== null ? E + "Capture" : null : E;
          lt = [];
          for (var b = N, z; b !== null; ) {
            var w = b;
            if (z = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || z === null || C === null || (w = Yn(b, C), w != null && lt.push(
              Ei(b, w, z)
            )), xt) break;
            b = b.return;
          }
          0 < lt.length && (E = new M(
            E,
            K,
            null,
            a,
            O
          ), U.push({ event: E, listeners: lt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (M = t === "mouseover" || t === "pointerover", E = t === "mouseout" || t === "pointerout", M && a !== Cs && (K = a.relatedTarget || a.fromElement) && (yl(K) || K[Gl]))
            break t;
          (E || M) && (K = O.window === O ? O : (M = O.ownerDocument) ? M.defaultView || M.parentWindow : window, E ? (M = a.relatedTarget || a.toElement, E = N, M = M ? yl(M) : null, M !== null && (xt = S(M), lt = M.tag, M !== xt || lt !== 5 && lt !== 27 && lt !== 6) && (M = null)) : (E = null, M = N), E !== M && (lt = Ko, w = "onMouseLeave", C = "onMouseEnter", b = "mouse", (t === "pointerout" || t === "pointerover") && (lt = Io, w = "onPointerLeave", C = "onPointerEnter", b = "pointer"), xt = E == null ? K : Gn(E), z = M == null ? K : Gn(M), K = new lt(
            w,
            b + "leave",
            E,
            a,
            O
          ), K.target = xt, K.relatedTarget = z, w = null, yl(O) === N && (lt = new lt(
            C,
            b + "enter",
            M,
            a,
            O
          ), lt.target = z, lt.relatedTarget = xt, w = lt), xt = w, lt = E && M ? ct(
            E,
            M,
            N0
          ) : null, E !== null && Zm(
            U,
            K,
            E,
            lt,
            !1
          ), M !== null && xt !== null && Zm(
            U,
            xt,
            M,
            lt,
            !0
          )));
        }
        t: {
          if (E = N ? Gn(N) : window, M = E.nodeName && E.nodeName.toLowerCase(), M === "select" || M === "input" && E.type === "file")
            var P = lf;
          else if (ef(E))
            if (nf)
              P = Mv;
            else {
              P = zv;
              var Nt = Av;
            }
          else
            M = E.nodeName, !M || M.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? N && Ts(N.elementType) && (P = lf) : P = _v;
          if (P && (P = P(t, N))) {
            af(
              U,
              P,
              a,
              O
            );
            break t;
          }
          Nt && Nt(t, E, N);
        }
        switch (Nt = N ? Gn(N) : window, t) {
          case "focusin":
            (ef(Nt) || Nt.contentEditable === "true") && ($l = Nt, Bs = N, $n = null);
            break;
          case "focusout":
            $n = Bs = $l = null;
            break;
          case "mousedown":
            Ls = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ls = !1, mf(U, a, O);
            break;
          case "selectionchange":
            if (Dv) break;
          case "keydown":
          case "keyup":
            mf(U, a, O);
        }
        var rt;
        if (Rs)
          t: {
            switch (t) {
              case "compositionstart":
                var pt = "onCompositionStart";
                break t;
              case "compositionend":
                pt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                pt = "onCompositionUpdate";
                break t;
            }
            pt = void 0;
          }
        else
          Il ? Po(t, a) && (pt = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (pt = "onCompositionStart");
        pt && ($o && a.locale !== "ko" && (Il || pt !== "onCompositionStart" ? pt === "onCompositionEnd" && Il && (rt = Qo()) : (Va = O, _s = "value" in Va ? Va.value : Va.textContent, Il = !0)), Nt = Ju(N, pt), 0 < Nt.length && (pt = new Jo(
          pt,
          t,
          null,
          a,
          O
        ), U.push({ event: pt, listeners: Nt }), rt ? pt.data = rt : (rt = tf(a), rt !== null && (pt.data = rt)))), (rt = Sv ? Ev(t, a) : Tv(t, a)) && (pt = Ju(N, "onBeforeInput"), 0 < pt.length && (Nt = new Jo(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          O
        ), U.push({
          event: Nt,
          listeners: pt
        }), Nt.data = rt)), S0(
          U,
          t,
          N,
          a,
          O
        );
      }
      Xm(U, e);
    });
  }
  function Ei(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function Ju(t, e) {
    for (var a = e + "Capture", l = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Yn(t, a), n != null && l.unshift(
        Ei(t, n, i)
      ), n = Yn(t, e), n != null && l.push(
        Ei(t, n, i)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function N0(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Zm(t, e, a, l, n) {
    for (var i = e._reactName, u = []; a !== null && a !== l; ) {
      var f = a, m = f.alternate, N = f.stateNode;
      if (f = f.tag, m !== null && m === l) break;
      f !== 5 && f !== 26 && f !== 27 || N === null || (m = N, n ? (N = Yn(a, i), N != null && u.unshift(
        Ei(a, N, m)
      )) : n || (N = Yn(a, i), N != null && u.push(
        Ei(a, N, m)
      ))), a = a.return;
    }
    u.length !== 0 && t.push({ event: e, listeners: u });
  }
  var A0 = /\r\n?/g, z0 = /\u0000|\uFFFD/g;
  function Km(t) {
    return (typeof t == "string" ? t : "" + t).replace(A0, `
`).replace(z0, "");
  }
  function Jm(t, e) {
    return e = Km(e), Km(t) === e;
  }
  function Ht(t, e, a, l, n, i) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || Zl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && Zl(t, "" + l);
        else return;
        break;
      case "className":
        Gi(t, "class", l);
        break;
      case "tabIndex":
        Gi(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Gi(t, a, l);
        break;
      case "style":
        Yo(t, l, i);
        return;
      case "data":
        if (e !== "object") {
          Gi(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = Yi(l), t.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (a === "formAction" ? (e !== "input" && Ht(t, e, "name", n.name, n, null), Ht(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ht(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ht(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ht(t, e, "encType", n.encType, n, null), Ht(t, e, "method", n.method, n, null), Ht(t, e, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = Yi(l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = oa);
        return;
      case "onScroll":
        l != null && Tt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && Tt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            (i != null ? i.__html : void 0) !== a && (t.innerHTML = a);
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        a = Yi(l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(a) : t.setAttribute(a, l);
        break;
      case "popover":
        Tt("beforetoggle", t), Tt("toggle", t), qi(t, "popover", l);
        break;
      case "xlinkActuate":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Na(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Na(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Na(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        qi(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Zh.get(a) || a, qi(t, a, l);
        else return;
    }
    Dt = !0;
  }
  function Sr(t, e, a, l, n, i) {
    switch (a) {
      case "style":
        Yo(t, l, i);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            (i != null ? i.__html : void 0) !== a && (t.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Zl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Zl(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && Tt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && Tt("scrollend", t);
        return;
      case "onClick":
        l != null && (t.onclick = oa);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!jo.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), i = a.slice(2, n ? a.length - 7 : void 0), e = t[ze] || null, e = e != null ? e[a] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof l == "function")) {
              typeof e != "function" && e !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(i, l, n);
              break t;
            }
            Dt = !0, a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : qi(t, a, l);
          }
        return;
    }
    Dt = !0;
  }
  function ye(t, e, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Tt("error", t), Tt("load", t);
        var l = !1, n = !1, i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var u = a[i];
            if (u != null)
              switch (i) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Ht(t, e, i, u, a, null);
              }
          }
        n && Ht(t, e, "srcSet", a.srcSet, a, null), l && Ht(t, e, "src", a.src, a, null);
        return;
      case "input":
        Tt("invalid", t);
        var f = i = u = n = null, m = null, N = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var O = a[l];
            if (O != null)
              switch (l) {
                case "name":
                  n = O;
                  break;
                case "type":
                  u = O;
                  break;
                case "checked":
                  m = O;
                  break;
                case "defaultChecked":
                  N = O;
                  break;
                case "value":
                  i = O;
                  break;
                case "defaultValue":
                  f = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ht(t, e, l, O, a, null);
              }
          }
        Bo(
          t,
          i,
          f,
          m,
          N,
          u,
          n,
          !1
        );
        return;
      case "select":
        Tt("invalid", t), l = u = i = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (f = a[n], f != null))
            switch (n) {
              case "value":
                i = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "multiple":
                l = f;
              default:
                Ht(t, e, n, f, a, null);
            }
        e = i, a = u, t.multiple = !!l, e != null ? Ql(t, !!l, e, !1) : a != null && Ql(t, !!l, a, !0);
        return;
      case "textarea":
        Tt("invalid", t), i = n = l = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (f = a[u], f != null))
            switch (u) {
              case "value":
                l = f;
                break;
              case "defaultValue":
                n = f;
                break;
              case "children":
                i = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(o(91));
                break;
              default:
                Ht(t, e, u, f, a, null);
            }
        qo(t, l, n, i);
        return;
      case "option":
        for (m in a)
          if (a.hasOwnProperty(m) && (l = a[m], l != null))
            switch (m) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ht(t, e, m, l, a, null);
            }
        return;
      case "dialog":
        Tt("beforetoggle", t), Tt("toggle", t), Tt("cancel", t), Tt("close", t);
        break;
      case "iframe":
      case "object":
        Tt("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Si.length; l++)
          Tt(Si[l], t);
        break;
      case "image":
        Tt("error", t), Tt("load", t);
        break;
      case "details":
        Tt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Tt("error", t), Tt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (N in a)
          if (a.hasOwnProperty(N) && (l = a[N], l != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ht(t, e, N, l, a, null);
            }
        return;
      default:
        if (Ts(e)) {
          for (O in a)
            a.hasOwnProperty(O) && (l = a[O], l !== void 0 && Sr(
              t,
              e,
              O,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (f in a)
      a.hasOwnProperty(f) && (l = a[f], l != null && Ht(t, e, f, l, a, null));
  }
  var _0 = {};
  function M0(t, e, a, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, i = null, u = null, f = null, m = null, N = null, O = null;
        for (M in a) {
          var U = a[M];
          if (a.hasOwnProperty(M) && U != null)
            switch (M) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = U;
              default:
                l.hasOwnProperty(M) || Ht(t, e, M, null, l, U);
            }
        }
        for (var E in l) {
          var M = l[E];
          if (U = a[E], l.hasOwnProperty(E) && (M != null || U != null))
            switch (E) {
              case "type":
                M !== U && (Dt = !0), i = M;
                break;
              case "name":
                M !== U && (Dt = !0), n = M;
                break;
              case "checked":
                M !== U && (Dt = !0), N = M;
                break;
              case "defaultChecked":
                M !== U && (Dt = !0), O = M;
                break;
              case "value":
                M !== U && (Dt = !0), u = M;
                break;
              case "defaultValue":
                M !== U && (Dt = !0), f = M;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(o(137, e));
                break;
              default:
                M !== U && Ht(
                  t,
                  e,
                  E,
                  M,
                  l,
                  U
                );
            }
        }
        Ss(
          t,
          u,
          f,
          m,
          N,
          O,
          i,
          n
        );
        return;
      case "select":
        M = u = f = E = null;
        for (i in a)
          if (m = a[i], a.hasOwnProperty(i) && m != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                M = m;
              default:
                l.hasOwnProperty(i) || Ht(
                  t,
                  e,
                  i,
                  null,
                  l,
                  m
                );
            }
        for (n in l)
          if (i = l[n], m = a[n], l.hasOwnProperty(n) && (i != null || m != null))
            switch (n) {
              case "value":
                i !== m && (Dt = !0), E = i;
                break;
              case "defaultValue":
                i !== m && (Dt = !0), f = i;
                break;
              case "multiple":
                i !== m && (Dt = !0), u = i;
              default:
                i !== m && Ht(
                  t,
                  e,
                  n,
                  i,
                  l,
                  m
                );
            }
        e = f, a = u, l = M, E != null ? Ql(t, !!a, E, !1) : !!l != !!a && (e != null ? Ql(t, !!a, e, !0) : Ql(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        M = E = null;
        for (f in a)
          if (n = a[f], a.hasOwnProperty(f) && n != null && !l.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ht(t, e, f, null, l, n);
            }
        for (u in l)
          if (n = l[u], i = a[u], l.hasOwnProperty(u) && (n != null || i != null))
            switch (u) {
              case "value":
                n !== i && (Dt = !0), E = n;
                break;
              case "defaultValue":
                n !== i && (Dt = !0), M = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && Ht(t, e, u, n, l, i);
            }
        Lo(t, E, M);
        return;
      case "option":
        for (var K in a)
          if (E = a[K], a.hasOwnProperty(K) && E != null && !l.hasOwnProperty(K))
            switch (K) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ht(
                  t,
                  e,
                  K,
                  null,
                  l,
                  E
                );
            }
        for (m in l)
          if (E = l[m], M = a[m], l.hasOwnProperty(m) && E !== M && (E != null || M != null))
            switch (m) {
              case "selected":
                E !== M && (Dt = !0), t.selected = E && typeof E != "function" && typeof E != "symbol";
                break;
              default:
                Ht(
                  t,
                  e,
                  m,
                  E,
                  l,
                  M
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var lt in a)
          E = a[lt], a.hasOwnProperty(lt) && E != null && !l.hasOwnProperty(lt) && Ht(t, e, lt, null, l, E);
        for (N in l)
          if (E = l[N], M = a[N], l.hasOwnProperty(N) && E !== M && (E != null || M != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  N,
                  E,
                  l,
                  M
                );
            }
        return;
      default:
        if (Ts(e)) {
          for (var xt in a)
            E = a[xt], a.hasOwnProperty(xt) && E !== void 0 && !l.hasOwnProperty(xt) && Sr(
              t,
              e,
              xt,
              void 0,
              l,
              E
            );
          for (O in l)
            E = l[O], M = a[O], !l.hasOwnProperty(O) || E === M || E === void 0 && M === void 0 || Sr(
              t,
              e,
              O,
              E,
              l,
              M
            );
          return;
        }
    }
    for (var C in a)
      E = a[C], a.hasOwnProperty(C) && E != null && !l.hasOwnProperty(C) && Ht(t, e, C, null, l, E);
    for (U in l)
      E = l[U], M = a[U], !l.hasOwnProperty(U) || E === M || E == null && M == null || Ht(t, e, U, E, l, M);
  }
  function Im(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function O0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], i = n.transferSize, u = n.initiatorType, f = n.duration;
        if (i && f && Im(u)) {
          for (u = 0, f = n.responseEnd, l += 1; l < a.length; l++) {
            var m = a[l], N = m.startTime;
            if (N > f) break;
            var O = m.transferSize, U = m.initiatorType;
            O && Im(U) && (m = m.responseEnd, u += O * (m < f ? 1 : (f - N) / (m - N)));
          }
          if (--l, e += 8 * (i + u) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Er = null, Tr = null;
  function Ti(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function $m(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Fm(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Wm(t, e, a, l) {
    return a = Ti(
      a
    ).createElement(t), a[de] = l, a[ze] = e, ye(a, t, e), ce(a), a;
  }
  function Cr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Nr = null;
  function D0() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Nr ? !1 : (Nr = t, !0) : (Nr = null, !1);
  }
  var Ar = typeof setTimeout == "function" ? setTimeout : void 0, j0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Pm = typeof Promise == "function" ? Promise : void 0, tp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ar, R0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Pm < "u" ? function(t) {
    return Pm.resolve(null).then(t).catch(w0);
  } : Ar;
  function w0(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function rl(t) {
    return t === "head";
  }
  function ep(t, e) {
    var a = e, l = 0;
    do {
      var n = a.nextSibling;
      if (t.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            t.removeChild(n), On(e);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          wr(
            t.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = t.ownerDocument.head, wr(a);
          for (var i = a.firstChild; i; ) {
            var u = i.nextSibling, f = i.nodeName;
            i[qn] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = u;
          }
        } else
          a === "body" && wr(t.ownerDocument.body);
      a = n;
    } while (a);
    On(e);
  }
  function ap(t, e) {
    var a = t;
    t = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (t === 0) break;
          t--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
      a = l;
    } while (a);
  }
  function lp(t, e, a) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, a != null && (t.style.viewTransitionClass = a), a = getComputedStyle(t), a.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var l = 1;
      else
        for (var n = l = 0; n < e.length; n++) {
          var i = e[n];
          0 < i.width && 0 < i.height && l++;
        }
      l === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + a.paddingTop, t.marginBottom = "-" + a.paddingBottom);
    }
  }
  function np(t, e) {
    t = t.style, e = e.style;
    var a = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (a = e.display, t.display = a == null || typeof a == "boolean" ? "" : a, a = e.margin, a != null ? t.margin = a : (a = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = a == null || typeof a == "boolean" ? "" : a, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function k0(t, e, a) {
    return a = a.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth
    };
  }
  function zr(t) {
    var e = t.getBoundingClientRect(), a = getComputedStyle(t);
    return k0(e, a, t);
  }
  function U0(t) {
    return t.documentElement.clientHeight;
  }
  function H0(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function B0(t, e, a, l, n, i, u, f, m) {
    var N = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var O = N.startViewTransition({
        update: function() {
          var E = N.defaultView, M = E.navigation && E.navigation.transition, K = N.fonts.status;
          l();
          var lt = [];
          if (K === "loaded" && (U0(N), N.fonts.status === "loading" && lt.push(N.fonts.ready)), K = lt.length, t !== null)
            for (var xt = t.suspenseyImages, C = 0, b = 0; b < xt.length; b++) {
              var z = xt[b];
              if (!z.complete) {
                var w = z.getBoundingClientRect();
                if (0 < w.bottom && 0 < w.right && w.top < E.innerHeight && w.left < E.innerWidth) {
                  if (C += Np(z), C > Fu) {
                    lt.length = K;
                    break;
                  }
                  z = new Promise(
                    H0.bind(z)
                  ), lt.push(z);
                }
              }
            }
          if (0 < lt.length)
            return E = Promise.race([
              Promise.all(lt),
              new Promise(function(P) {
                return setTimeout(P, 500);
              })
            ]).then(n, n), (M ? Promise.allSettled([M.finished, E]) : E).then(i, i);
          if (n(), M)
            return M.finished.then(
              i,
              i
            );
          i();
        },
        types: a
      });
      N.__reactViewTransition = O;
      var U = [];
      return O.ready.then(
        function() {
          for (var E = N.documentElement.getAnimations({
            subtree: !0
          }), M = 0; M < E.length; M++) {
            var K = E[M], lt = K.effect, xt = lt.pseudoElement;
            if (xt != null && xt.startsWith("::view-transition")) {
              U.push(K), K = lt.getKeyframes();
              for (var C = xt = void 0, b = !0, z = 0; z < K.length; z++) {
                var w = K[z], P = w.width;
                if (xt === void 0) xt = P;
                else if (xt !== P) {
                  b = !1;
                  break;
                }
                if (P = w.height, C === void 0) C = P;
                else if (C !== P) {
                  b = !1;
                  break;
                }
                delete w.width, delete w.height, w.transform === "none" && delete w.transform;
              }
              b && xt !== void 0 && C !== void 0 && (lt.setKeyframes(K), b = getComputedStyle(
                lt.target,
                lt.pseudoElement
              ), b.width !== xt || b.height !== C) && (b = K[0], b.width = xt, b.height = C, b = K[K.length - 1], b.width = xt, b.height = C, lt.setKeyframes(K));
            }
          }
          u();
        },
        function(E) {
          N.__reactViewTransition === O && (N.__reactViewTransition = null);
          try {
            if (typeof E == "object" && E !== null)
              switch (E.name) {
                case "InvalidStateError":
                  (E.message === "View transition was skipped because document visibility state is hidden." || E.message === "Skipping view transition because document visibility state has become hidden." || E.message === "Skipping view transition because viewport size changed." || E.message === "Transition was aborted because of invalid state") && (E = null);
              }
            E !== null && m(E);
          } finally {
            l(), n(), u();
          }
        }
      ), O.finished.finally(function() {
        for (var E = 0; E < U.length; E++)
          U[E].cancel();
        N.__reactViewTransition === O && (N.__reactViewTransition = null), f();
      }), O;
    } catch {
      return l(), n(), u(), null;
    }
  }
  function Bl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Bl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : V({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Bl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, a = t.getAnimations({ subtree: !0 }), l = [], n = 0; n < a.length; n++) {
      var i = a[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && l.push(a[n]);
    }
    return l;
  }, Bl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ip(t) {
    return {
      name: t,
      group: new Bl("group", t),
      imagePair: new Bl("image-pair", t),
      old: new Bl("old", t),
      new: new Bl("new", t)
    };
  }
  function Qe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Qe.prototype.addEventListener = function(t, e, a) {
    var l = null, n = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (sp(i, t, e, a) === -1) {
        var u = this, f = e;
        a != null && typeof a != "boolean" && a.once === !0 && (f = function(m) {
          u.removeEventListener(
            t,
            e,
            a
          ), typeof e == "function" ? e.call(this, m) : e.handleEvent(m);
        }), l !== null && (n = u.removeEventListener.bind(
          u,
          t,
          e,
          a
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = Cn(a), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: a,
          attachedListener: f,
          cleanup: n
        }), h(
          this._fragmentFiber.child,
          !1,
          L0,
          t,
          f,
          l
        );
      }
      this._eventListeners = i;
    }
  };
  function L0(t, e, a, l) {
    return $(t).addEventListener(
      e,
      a,
      l
    ), !1;
  }
  Qe.prototype.removeEventListener = function(t, e, a) {
    var l = this._eventListeners;
    if (l !== null && (e = sp(
      l,
      t,
      e,
      a
    ), e !== -1)) {
      var n = l[e];
      a = n.attachedListener;
      var i = n.cleanup;
      n = Cn(n.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        q0,
        t,
        a,
        n
      ), l.splice(e, 1), i !== null && i();
    }
  };
  function q0(t, e, a, l) {
    return $(t).removeEventListener(
      e,
      a,
      l
    ), !1;
  }
  function Cn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function up(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function sp(t, e, a, l) {
    if (t.length === 0) return -1;
    l = up(l);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === a && up(i.optionsOrUseCapture) === l)
        return n;
    }
    return -1;
  }
  Qe.prototype.dispatchEvent = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = $(e);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (a)
        for (var n = 0; n < a.length; n++) {
          var i = a[n];
          l.addEventListener(
            i.type,
            i.attachedListener,
            Cn(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), a)
        for (n = 0; n < a.length; n++)
          i = a[n], l.removeEventListener(
            i.type,
            i.attachedListener,
            Cn(i.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
    }
    return e.dispatchEvent(t);
  }, Qe.prototype.focus = function(t) {
    h(
      this._fragmentFiber.child,
      !0,
      cp,
      t,
      void 0,
      void 0
    );
  };
  function cp(t, e) {
    return t.tag === 6 ? !1 : (t = $(t), W0(t, e));
  }
  Qe.prototype.focusLast = function(t) {
    var e = [];
    h(
      this._fragmentFiber.child,
      !0,
      _r,
      e,
      void 0,
      void 0
    );
    for (var a = e.length - 1; 0 <= a && !cp(e[a], t); a--) ;
  };
  function _r(t, e) {
    return e.push(t), !1;
  }
  Qe.prototype.blur = function() {
    var t = T(
      this._fragmentFiber
    );
    t !== null && (t = $(t), t = Ti(t).activeElement, t !== null && h(
      this._fragmentFiber.child,
      !1,
      G0,
      t,
      void 0,
      void 0
    ));
  };
  function G0(t, e) {
    return t.tag === 6 ? !1 : (t = $(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Qe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), h(
      this._fragmentFiber.child,
      !1,
      Y0,
      t,
      void 0,
      void 0
    );
  };
  function Y0(t, e) {
    return t.tag === 6 || (t = $(t), e.observe(t)), !1;
  }
  Qe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), h(
        this._fragmentFiber.child,
        !1,
        V0,
        t,
        void 0,
        void 0
      );
      for (var a = e = 0; a < ca.length; a++) {
        var l = ca[a];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : ca[e++] = l;
      }
      ca.length = e;
    }
  };
  function V0(t, e) {
    return t.tag === 6 || (t = $(t), e.unobserve(t)), !1;
  }
  var ca = [], Mr = !1;
  function X0(t, e, a) {
    ca.push({
      fragmentInstance: t,
      observer: e,
      instance: a
    }), Mr || (Mr = !0, P0(function() {
      Mr = !1;
      var l = ca;
      ca = [];
      for (var n = 0; n < l.length; n++) {
        var i = l[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Qe.prototype.getClientRects = function() {
    var t = [];
    return h(
      this._fragmentFiber.child,
      !1,
      Q0,
      t,
      void 0,
      void 0
    ), t;
  };
  function Q0(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      a.selectNodeContents(t), e.push.apply(e, a.getClientRects());
    } else
      t = $(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Qe.prototype.getRootNode = function(t) {
    var e = T(
      this._fragmentFiber
    );
    return e === null ? this : $(e).getRootNode(t);
  }, Qe.prototype.compareDocumentPosition = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    h(
      this._fragmentFiber.child,
      !1,
      _r,
      a,
      void 0,
      void 0
    );
    var l = $(e);
    if (a.length === 0) {
      if (a = l, q(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (a = e);
      }
      e = this._fragmentFiber;
      var n = l = a.compareDocumentPosition(t);
      return a === t ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = F(e)[1], a === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = $(a).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = $(a[0]), n = $(a[a.length - 1]);
    var i = q(this._fragmentFiber) ? e.parentElement : l;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = e.compareDocumentPosition(t), f = n.compareDocumentPosition(t), m = u & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = l && i && u & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || i && n === t || m || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Z0(
      e,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Z0(t, e, a, l, n) {
    var i = yl(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              a = !0;
              break t;
            }
            i = i.return;
          }
          a = !1;
        }
      return a;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      t: {
        for (i = e, e = T(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === a) && (e = ct(
      a,
      i,
      ot
    ), e === null ? e = !1 : (h(
      e,
      !0,
      W,
      i,
      a
    ), i = dt, dt = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === l) && (e = ct(
      l,
      i,
      ot
    ), e === null ? e = !1 : (h(
      e,
      !0,
      Z,
      i,
      l
    ), i = dt, mt = dt = null, e = i !== null)), e) : !1;
  }
  function rp(t, e) {
    var a = t.ownerDocument.createRange();
    a.selectNodeContents(t), t = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Qe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    h(
      this._fragmentFiber.child,
      !1,
      _r,
      e,
      void 0,
      void 0
    );
    var a = t !== !1;
    if (e.length === 0) {
      var l = F(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || T(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = $(l), rp(t, a);
        return;
      }
      if (l = $(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = a ? e.length - 1 : 0; l !== (a ? -1 : e.length); ) {
      var n = e[l];
      n.tag === 6 ? (n = $(n), rp(n, a)) : $(n).scrollIntoView(t), l += a ? -1 : 1;
    }
  };
  function K0(t, e) {
    return t = $(t), op(t, e), !1;
  }
  function op(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function fp(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        t.addEventListener(
          n.type,
          n.attachedListener,
          Cn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(i) {
      for (var u = 0, f = 0; f < ca.length; f++) {
        var m = ca[f];
        (m.fragmentInstance !== e || m.observer !== i || m.instance !== t) && (ca[u++] = m);
      }
      ca.length = u, i.observe(t);
    }), op(t, e));
  }
  function J0(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          Cn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(i) {
      typeof i.rootMargin == "string" ? X0(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Or(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (e = e.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Or(a), Li(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function I0(t, e, a, l) {
    for (; t.nodeType === 1; ) {
      var n = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[qn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = Pe(t.nextSibling), t === null) break;
    }
    return null;
  }
  function $0(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Pe(t.nextSibling), t === null)) return null;
    return t;
  }
  function dp(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Pe(t.nextSibling), t === null)) return null;
    return t;
  }
  function Dr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function jr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function F0(t, e) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || a.readyState !== "loading")
      e();
    else {
      var l = function() {
        e(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function Pe(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Rr = null;
  function mp(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (e === 0)
            return Pe(t.nextSibling);
          e--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function pp(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (e === 0) return t;
          e--;
        } else a !== "/$" && a !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function W0(t, e) {
    function a() {
      l = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var l = !1;
    try {
      t.ownerDocument.addEventListener("focus", a, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function P0(t) {
    tp(function() {
      tp(function(e) {
        return t(e);
      });
    });
  }
  function hp(t, e, a) {
    switch (e = Ti(a), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function vp(t, e, a) {
    for (var l in a) {
      var n = a[l];
      a.hasOwnProperty(l) && n != null && Ht(t, e, l, null, _0, n);
    }
    a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === oa && (t.onclick = null), Li(t);
  }
  function wr(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Li(t);
  }
  var ta = /* @__PURE__ */ new Map(), yp = /* @__PURE__ */ new Set();
  function Ci(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ba = tt.d;
  tt.d = {
    f: ty,
    r: ey,
    D: ay,
    C: ly,
    L: ny,
    m: iy,
    X: sy,
    S: uy,
    M: cy
  };
  function ty() {
    var t = Ba.f(), e = Yu();
    return t || e;
  }
  function ey(t) {
    var e = Yl(t);
    e !== null && e.tag === 5 && e.type === "form" ? bd(e) : Ba.r(t);
  }
  var Nn = typeof document > "u" ? null : document;
  function gp(t, e, a) {
    var l = Nn;
    if (l && typeof e == "string" && e) {
      var n = Ze(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), yp.has(n) || (yp.add(n), t = { rel: t, crossOrigin: a, href: e }, l.querySelector(n) === null && (e = l.createElement("link"), ye(e, "link", t), ce(e), l.head.appendChild(e)));
    }
  }
  function ay(t) {
    Ba.D(t), gp("dns-prefetch", t, null);
  }
  function ly(t, e) {
    Ba.C(t, e), gp("preconnect", t, e);
  }
  function ny(t, e, a) {
    Ba.L(t, e, a);
    var l = Nn;
    if (l && t && e) {
      var n = 'link[rel="preload"][as="' + Ze(e) + '"]';
      e === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + Ze(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + Ze(
        a.imageSizes
      ) + '"]')) : n += '[href="' + Ze(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = An(t);
          break;
        case "script":
          i = zn(t);
      }
      if (!(ta.has(i) || (t = V(
        {
          rel: "preload",
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), ta.set(i, t), l.querySelector(n) !== null || e === "style" && l.querySelector(Ni(i)) || e === "script" && l.querySelector(Ai(i))))) {
        var u = l.createElement("link");
        ye(u, "link", t), e === "style" && (u[Bi] = !0, u.onload = u.onerror = function() {
          Oo(u);
        }), ce(u), l.head.appendChild(u);
      }
    }
  }
  function iy(t, e) {
    Ba.m(t, e);
    var a = Nn;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Ze(l) + '"][href="' + Ze(t) + '"]', i = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = zn(t);
      }
      if (!ta.has(i) && (t = V({ rel: "modulepreload", href: t }, e), ta.set(i, t), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ai(i)))
              return;
        }
        l = a.createElement("link"), ye(l, "link", t), ce(l), a.head.appendChild(l);
      }
    }
  }
  function uy(t, e, a) {
    Ba.S(t, e, a);
    var l = Nn;
    if (l && t) {
      var n = Vl(l).hoistableStyles, i = An(t);
      e = e || "default";
      var u = n.get(i);
      if (!u) {
        var f = { loading: 0, preload: null };
        if (u = l.querySelector(
          Ni(i)
        ))
          f.loading = 5;
        else {
          t = V(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = ta.get(i)) && kr(t, a);
          var m = u = l.createElement("link");
          ce(m), ye(m, "link", t), m._p = new Promise(function(N, O) {
            m.onload = N, m.onerror = O;
          }), m.addEventListener("load", function() {
            f.loading |= 1;
          }), m.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Iu(u, e, l);
        }
        u = {
          type: "stylesheet",
          instance: u,
          count: 1,
          state: f
        }, n.set(i, u);
      }
    }
  }
  function sy(t, e) {
    Ba.X(t, e);
    var a = Nn;
    if (a && t) {
      var l = Vl(a).hoistableScripts, n = zn(t), i = l.get(n);
      i || (i = a.querySelector(Ai(n)), i || (t = V({ src: t, async: !0 }, e), (e = ta.get(n)) && Ur(t, e), i = a.createElement("script"), ce(i), ye(i, "link", t), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function cy(t, e) {
    Ba.M(t, e);
    var a = Nn;
    if (a && t) {
      var l = Vl(a).hoistableScripts, n = zn(t), i = l.get(n);
      i || (i = a.querySelector(Ai(n)), i || (t = V({ src: t, async: !0, type: "module" }, e), (e = ta.get(n)) && Ur(t, e), i = a.createElement("script"), ce(i), ye(i, "link", t), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function bp(t, e, a, l) {
    var n = (n = yt.current) ? Ci(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = An(a.href), e = Vl(
          n
        ).hoistableStyles, l = e.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = An(a.href);
          var i = Vl(
            n
          ).hoistableStyles, u = i.get(t);
          if (u || (n = n.ownerDocument || n, u = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, u), (i = n.querySelector(
            Ni(t)
          )) ? i._p || (u.instance = i, u.state.loading = 5) : (i = ta.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, ta.set(t, i)), ry(
            n,
            t,
            i,
            u.state
          ))), e && l === null)
            throw Error(o(528, ""));
          return u;
        }
        if (e && l !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (a = zn(a), e = Vl(
          n
        ).hoistableScripts, l = e.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function An(t) {
    return 'href="' + Ze(t) + '"';
  }
  function Ni(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function xp(t) {
    return V({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function ry(t, e, a, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Bi] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Bi] = !0, e.onload = e.onerror = Oo.bind(null, e), ye(e, "link", a), ce(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function zn(t) {
    return '[src="' + Ze(t) + '"]';
  }
  function Ai(t) {
    return "script[async]" + t;
  }
  function Sp(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Ze(a.href) + '"]'
          );
          if (l)
            return e.instance = l, ce(l), l;
          var n = V({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), ce(l), ye(l, "style", n), Iu(l, a.precedence, t), e.instance = l;
        case "stylesheet":
          n = An(a.href);
          var i = t.querySelector(
            Ni(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ce(i), i;
          l = xp(a), (n = ta.get(n)) && kr(l, n), i = (t.ownerDocument || t).createElement("link"), ce(i);
          var u = i;
          return u._p = new Promise(function(f, m) {
            u.onload = f, u.onerror = m;
          }), ye(i, "link", l), e.state.loading |= 4, Iu(i, a.precedence, t), e.instance = i;
        case "script":
          return i = zn(a.src), (n = t.querySelector(
            Ai(i)
          )) ? (e.instance = n, ce(n), n) : (l = a, (n = ta.get(i)) && (l = V({}, a), Ur(l, n)), t = t.ownerDocument || t, n = t.createElement("script"), ce(n), ye(n, "link", l), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, Iu(l, a.precedence, t));
    return e.instance;
  }
  function Iu(t, e, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, i = n, u = 0; u < l.length; u++) {
      var f = l[u];
      if (f.dataset.precedence === e) i = f;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function kr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Ur(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var $u = null;
  function Ep(t, e, a) {
    if ($u === null) {
      var l = /* @__PURE__ */ new Map(), n = $u = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = $u, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(t)) return l;
    for (l.set(t, null), a = a.getElementsByTagName(t), n = 0; n < a.length; n++) {
      var i = a[n];
      if (!(i[qn] || i[de] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var u = i.getAttribute(e) || "";
        u = t + u;
        var f = l.get(u);
        f ? f.push(i) : l.set(u, [i]);
      }
    }
    return l;
  }
  function Hr(t, e, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function oy(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Tp(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Cp(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Np(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ap(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Np(e), t.suspenseyImages.push(e)), t = my.bind(t), e.decode().then(t, t));
  }
  function fy(t, e, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = An(l.href), i = e.querySelector(
          Ni(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = zi.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = i, ce(i);
          return;
        }
        i = e.ownerDocument || e, l = xp(l), (n = ta.get(n)) && kr(l, n), i = i.createElement("link"), ce(i);
        var u = i;
        u._p = new Promise(function(f, m) {
          u.onload = f, u.onerror = m;
        }), ye(i, "link", l), a.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = zi.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var Fu = 0;
  function dy(t, e) {
    return t.stylesheets && t.count === 0 && Pu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && Pu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Fu === 0 && (Fu = 62500 * O0());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Pu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > Fu ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function zp(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Pu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function zi() {
    this.count--, zp(this);
  }
  function my() {
    this.imgCount--, zp(this);
  }
  var Wu = null;
  function Pu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Wu = /* @__PURE__ */ new Map(), e.forEach(py, t), Wu = null, zi.call(t));
  }
  function py(t, e) {
    if (!(e.state.loading & 4)) {
      var a = Wu.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Wu.set(t, a);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var u = n[i];
          (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (a.set(u.dataset.precedence, u), l = u);
        }
        l && a.set(null, l);
      }
      n = e.instance, u = n.getAttribute("data-precedence"), i = a.get(u) || l, i === l && a.set(null, n), a.set(u, n), this.count++, l = zi.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var _n = {
    $$typeof: j,
    Provider: null,
    Consumer: null,
    _currentValue: ie,
    _currentValue2: ie,
    _threadCount: 0
  };
  function hy(t, e, a, l, n, i, u, f, m) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ys(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ys(0), this.hiddenUpdates = ys(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function _p(t, e, a, l, n, i, u, f, m, N, O, U) {
    return t = new hy(
      t,
      e,
      a,
      u,
      m,
      N,
      O,
      U,
      f
    ), e = 1, i === !0 && (e |= 24), i = _e(3, null, null, e), t.current = i, i.stateNode = t, e = Ws(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: e
    }, ac(i), t;
  }
  function Mp(t) {
    return t ? (t = Pl, t) : Pl;
  }
  function Op(t, e, a, l, n, i) {
    n = Mp(n), l.context === null ? l.context = n : l.pendingContext = n, l = Fa(e), l.payload = { element: a }, i = i === void 0 ? null : i, i !== null && (l.callback = i), a = Wa(t, l, e), a !== null && (je(a, t, e), li(a, t, e));
  }
  function Dp(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function Br(t, e) {
    Dp(t, e), (t = t.alternate) && Dp(t, e);
  }
  function jp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Sl(t, 67108864);
      e !== null && je(e, t, 67108864), Br(t, 67108864);
    }
  }
  function Rp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Xe();
      e = gs(e);
      var a = Sl(t, e);
      a !== null && je(a, t, e), Br(t, e);
    }
  }
  var Mn = !0;
  function vy(t, e, a, l) {
    var n = X.T;
    X.T = null;
    var i = tt.p;
    try {
      tt.p = 2, Lr(t, e, a, l);
    } finally {
      tt.p = i, X.T = n;
    }
  }
  function yy(t, e, a, l) {
    var n = X.T;
    X.T = null;
    var i = tt.p;
    try {
      tt.p = 8, Lr(t, e, a, l);
    } finally {
      tt.p = i, X.T = n;
    }
  }
  function Lr(t, e, a, l) {
    if (Mn) {
      var n = qr(l);
      if (n === null)
        xr(
          t,
          e,
          l,
          ts,
          a
        ), kp(t, l);
      else if (by(
        n,
        t,
        e,
        a,
        l
      ))
        l.stopPropagation();
      else if (kp(t, l), e & 4 && -1 < gy.indexOf(t)) {
        for (; n !== null; ) {
          var i = Yl(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var u = vl(i.pendingLanes);
                  if (u !== 0) {
                    var f = i;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; u; ) {
                      var m = 1 << 31 - He(u);
                      f.entanglements[1] |= m, u &= ~m;
                    }
                    xa(i), (jt & 6) === 0 && (Lu = ke() + 500, xi(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = Sl(i, 2), f !== null && je(f, i, 2), Yu(), Br(i, 2);
            }
          if (i = qr(l), i === null && xr(
            t,
            e,
            l,
            ts,
            a
          ), i === n) break;
          n = i;
        }
        n !== null && l.stopPropagation();
      } else
        xr(
          t,
          e,
          l,
          null,
          a
        );
    }
  }
  function qr(t) {
    return t = Ns(t), Gr(t);
  }
  var ts = null;
  function Gr(t) {
    if (ts = null, t = yl(t), t !== null) {
      var e = S(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = v(e), t !== null) return t;
          t = null;
        } else if (a === 31) {
          if (t = p(e), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ts = t, null;
  }
  function wp(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Oh()) {
          case go:
            return 2;
          case bo:
            return 8;
          case Ri:
          case Dh:
            return 32;
          case xo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Yr = !1, ol = null, fl = null, dl = null, _i = /* @__PURE__ */ new Map(), Mi = /* @__PURE__ */ new Map(), ml = [], gy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function kp(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ol = null;
        break;
      case "dragenter":
      case "dragleave":
        fl = null;
        break;
      case "mouseover":
      case "mouseout":
        dl = null;
        break;
      case "pointerover":
      case "pointerout":
        _i.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Mi.delete(e.pointerId);
    }
  }
  function Oi(t, e, a, l, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = Yl(e), e !== null && jp(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function by(t, e, a, l, n) {
    switch (e) {
      case "focusin":
        return ol = Oi(
          ol,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return fl = Oi(
          fl,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return dl = Oi(
          dl,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return _i.set(
          i,
          Oi(
            _i.get(i) || null,
            t,
            e,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, Mi.set(
          i,
          Oi(
            Mi.get(i) || null,
            t,
            e,
            a,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Up(t) {
    var e = yl(t.target);
    if (e !== null) {
      var a = S(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = v(a), e !== null) {
            t.blockedOn = e, zo(t.priority, function() {
              Rp(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = p(a), e !== null) {
            t.blockedOn = e, zo(t.priority, function() {
              Rp(a);
            });
            return;
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function es(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = qr(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        Cs = l, a.target.dispatchEvent(l), Cs = null;
      } else
        return e = Yl(a), e !== null && jp(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function Hp(t, e, a) {
    es(t) && a.delete(e);
  }
  function xy() {
    Yr = !1, ol !== null && es(ol) && (ol = null), fl !== null && es(fl) && (fl = null), dl !== null && es(dl) && (dl = null), _i.forEach(Hp), Mi.forEach(Hp);
  }
  function as(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Yr || (Yr = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      xy
    )));
  }
  var ls = null;
  function Bp(t) {
    ls !== t && (ls = t, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        ls === t && (ls = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], l = t[e + 1], n = t[e + 2];
          if (typeof l != "function") {
            if (Gr(l || a) === null)
              continue;
            break;
          }
          var i = Yl(a);
          i !== null && (t.splice(e, 3), e -= 3, Tc(
            i,
            {
              pending: !0,
              data: n,
              method: a.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function On(t) {
    function e(m) {
      return as(m, t);
    }
    ol !== null && as(ol, t), fl !== null && as(fl, t), dl !== null && as(dl, t), _i.forEach(e), Mi.forEach(e);
    for (var a = 0; a < ml.length; a++) {
      var l = ml[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < ml.length && (a = ml[0], a.blockedOn === null); )
      Up(a), a.blockedOn === null && ml.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], i = a[l + 1], u = n[ze] || null;
        if (typeof i == "function")
          u || Bp(a);
        else if (u) {
          var f = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, u = i[ze] || null)
              f = u.formAction;
            else if (Gr(n) !== null) continue;
          } else f = u.action;
          typeof f == "function" ? a[l + 1] = f : (a.splice(l, 3), l -= 3), Bp(a);
        }
      }
  }
  function Lp() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(u) {
            return n = u;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Vr(t) {
    this._internalRoot = t;
  }
  ns.prototype.render = Vr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var a = e.current, l = Xe();
    Op(a, l, t, e, null, null);
  }, ns.prototype.unmount = Vr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Op(t.current, 2, null, t, null, null), Yu(), e[Gl] = null;
    }
  };
  function ns(t) {
    this._internalRoot = t;
  }
  ns.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Ao();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < ml.length && e !== 0 && e < ml[a].priority; a++) ;
      ml.splice(a, 0, t), a === 0 && Up(t);
    }
  };
  var qp = s.version;
  if (qp !== "19.3.1")
    throw Error(
      o(
        527,
        qp,
        "19.3.1"
      )
    );
  tt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = _(e), t = t !== null ? A(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Sy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: X,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var is = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!is.isDisabled && is.supportsFiber)
      try {
        Hn = is.inject(
          Sy
        ), Ue = is;
      } catch {
      }
  }
  return Di.createRoot = function(t, e) {
    if (!g(t)) throw Error(o(299));
    var a = !1, l = "", n = Md, i = Od, u = Dd;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (u = e.onRecoverableError)), e = _p(
      t,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      i,
      u,
      Lp
    ), t[Gl] = e.current, br(t), new Vr(e);
  }, Di.hydrateRoot = function(t, e, a) {
    if (!g(t)) throw Error(o(299));
    var l = !1, n = "", i = Md, u = Od, f = Dd, m = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (f = a.onRecoverableError), a.formState !== void 0 && (m = a.formState)), e = _p(
      t,
      1,
      !0,
      e,
      a ?? null,
      l,
      n,
      m,
      i,
      u,
      f,
      Lp
    ), e.context = Mp(null), a = e.current, l = Xe(), l = gs(l), n = Fa(l), n.callback = null, Wa(a, n, l), a = l, e.current.lanes = a, Ln(e, a), xa(e), t[Gl] = e.current, br(t), new ns(e);
  }, Di.version = "19.3.1", Di;
}
var Jp;
function jy() {
  if (Jp) return Qr.exports;
  Jp = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (s) {
        console.error(s);
      }
  }
  return r(), Qr.exports = Dy(), Qr.exports;
}
var Ry = jy();
const wy = '[data-artifact-theme]{--artifact-primary: #d4a24c;--artifact-accent: #f59e0b;--artifact-surface: #1c1712;--artifact-text: #f5ead6;--artifact-border: #7c5a2b;--artifact-surface-elevated: color-mix(in srgb, var(--artifact-surface) 82%, var(--artifact-text) 18%);--artifact-surface-recessed: color-mix(in srgb, var(--artifact-surface) 88%, #000 12%);--artifact-muted: color-mix(in srgb, var(--artifact-text) 65%, transparent);--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 10px}[data-artifact-theme=parchment],[data-artifact-theme=parchment-cipher]{--artifact-primary: #8c2f39;--artifact-accent: #b45309;--artifact-surface: #f4ead5;--artifact-surface-elevated: #fbf5e6;--artifact-surface-recessed: #e6d6b5;--artifact-text: #2c2015;--artifact-border: #a68b67;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: Georgia, "Palatino Linotype", serif;--artifact-radius: 8px}[data-artifact-theme=brass-alchemy]{--artifact-primary: #d4a24c;--artifact-accent: #f59e0b;--artifact-surface: #1c1712;--artifact-text: #f5ead6;--artifact-border: #7c5a2b;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 10px}[data-artifact-theme=arcane-stone]{--artifact-primary: #8b5cf6;--artifact-accent: #38bdf8;--artifact-surface: #141521;--artifact-text: #e8e7f7;--artifact-border: #46436b;--artifact-font-display: "Palatino Linotype", Georgia, serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 10px}[data-artifact-theme=obsidian-vault]{--artifact-primary: #e11d48;--artifact-accent: #fbbf24;--artifact-surface: #0d0c12;--artifact-text: #f3f1f5;--artifact-border: #4b2334;--artifact-font-display: Georgia, serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 10px}[data-artifact-theme=tavern-wood]{--artifact-primary: #b45309;--artifact-accent: #d97706;--artifact-surface: #2b1b12;--artifact-surface-elevated: #3a2619;--artifact-surface-recessed: #1f130c;--artifact-text: #f5e7d0;--artifact-border: #6b4423;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px}[data-artifact-theme=specimen]{--artifact-primary: #d97706;--artifact-accent: #f59e0b;--artifact-surface: #1f1912;--artifact-surface-elevated: #2a2219;--artifact-surface-recessed: #16110c;--artifact-text: #efe2c6;--artifact-border: #6b4f2b;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px}[data-artifact-theme=wanted]{--artifact-primary: #92400e;--artifact-accent: #b91c1c;--artifact-surface: #efe0be;--artifact-surface-elevated: #f6ebd2;--artifact-surface-recessed: #dec89b;--artifact-text: #291a0d;--artifact-border: #78552b;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px}[data-artifact-theme=blueprint]{--artifact-primary: #38bdf8;--artifact-accent: #0284c7;--artifact-surface: #0f2942;--artifact-surface-elevated: #163859;--artifact-surface-recessed: #0a1e33;--artifact-text: #e0f2fe;--artifact-border: #3b82b6;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px}[data-artifact-theme=bestiary]{--artifact-primary: #991b1b;--artifact-accent: #4d7c0f;--artifact-surface: #ece4cc;--artifact-surface-elevated: #f5efe0;--artifact-surface-recessed: #dcd1b2;--artifact-text: #262118;--artifact-border: #8c7d5c;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px}[data-artifact-theme=tablet]{--artifact-primary: #a8a29e;--artifact-accent: #d97706;--artifact-surface: #292524;--artifact-surface-elevated: #36312f;--artifact-surface-recessed: #1c1917;--artifact-text: #e7e5e4;--artifact-border: #57534e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px}[data-artifact-theme=pamphlet]{--artifact-primary: #b91c1c;--artifact-accent: #a16207;--artifact-surface: #f2ead7;--artifact-surface-elevated: #faf4e6;--artifact-surface-recessed: #e2d6bc;--artifact-text: #1f1b16;--artifact-border: #78716c;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 2px}[data-artifact-theme=ledger]{--artifact-primary: #047857;--artifact-accent: #b91c1c;--artifact-surface: #f3efe2;--artifact-surface-elevated: #faf7ee;--artifact-surface-recessed: #e4decb;--artifact-text: #1f2924;--artifact-border: #8b9b8e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px}[data-artifact-theme=cyber-crt],[data-artifact-theme=crt],[data-artifact-theme=netrunner-terminal]{--artifact-primary: #22c55e;--artifact-accent: #06b6d4;--artifact-surface: #09110d;--artifact-surface-elevated: #0f1d16;--artifact-surface-recessed: #040a07;--artifact-text: #d1fae5;--artifact-border: #1f6f46;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px}[data-artifact-theme=rusted-boiler],[data-artifact-theme=weathered-metal]{--artifact-primary: #c25934;--artifact-accent: #fb923c;--artifact-surface: #1a1413;--artifact-surface-elevated: #261e1c;--artifact-surface-recessed: #120d0c;--artifact-text: #efe2dc;--artifact-border: #6b3b2c;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px}[data-artifact-theme=phone]{--artifact-primary: #3b82f6;--artifact-accent: #60a5fa;--artifact-surface: #0f172a;--artifact-surface-elevated: #1e293b;--artifact-surface-recessed: #090f1d;--artifact-text: #f1f5f9;--artifact-border: #334155;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 14px}[data-artifact-theme=netlog]{--artifact-primary: #f43f5e;--artifact-accent: #fb7185;--artifact-surface: #12090d;--artifact-surface-elevated: #1e0f16;--artifact-surface-recessed: #0a0507;--artifact-text: #ffe4e6;--artifact-border: #881337;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px}[data-artifact-theme=holoboard]{--artifact-primary: #06b6d4;--artifact-accent: #a855f7;--artifact-surface: #071521;--artifact-surface-elevated: #0c2235;--artifact-surface-recessed: #040d15;--artifact-text: #e0f2fe;--artifact-border: #0e7490;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 8px}[data-artifact-theme=memo]{--artifact-primary: #2563eb;--artifact-accent: #475569;--artifact-surface: #f8fafc;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #e2e8f0;--artifact-text: #0f172a;--artifact-border: #cbd5e1;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px}[data-artifact-theme=laptop]{--artifact-primary: #6366f1;--artifact-accent: #818cf8;--artifact-surface: #11131a;--artifact-surface-elevated: #1b1f2b;--artifact-surface-recessed: #0a0c11;--artifact-text: #e2e8f0;--artifact-border: #31374a;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 8px}[data-artifact-theme=cctv]{--artifact-primary: #ef4444;--artifact-accent: #a3e635;--artifact-surface: #0b0e0c;--artifact-surface-elevated: #151a17;--artifact-surface-recessed: #050706;--artifact-text: #d4d4d8;--artifact-border: #3f3f46;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 2px}[data-artifact-theme=datashard]{--artifact-primary: #eab308;--artifact-accent: #06b6d4;--artifact-surface: #121210;--artifact-surface-elevated: #1d1d19;--artifact-surface-recessed: #090908;--artifact-text: #fef9c3;--artifact-border: #713f12;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px}[data-artifact-theme=contract]{--artifact-primary: #ec4899;--artifact-accent: #f59e0b;--artifact-surface: #141118;--artifact-surface-elevated: #201b27;--artifact-surface-recessed: #0b090e;--artifact-text: #f5f3ff;--artifact-border: #6b21a8;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px}[data-artifact-theme=pass]{--artifact-primary: #0d9488;--artifact-accent: #f59e0b;--artifact-surface: #f0fdfa;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #ccfbf1;--artifact-text: #134e4a;--artifact-border: #5eead4;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 8px}[data-artifact-theme=medical]{--artifact-primary: #0284c7;--artifact-accent: #10b981;--artifact-surface: #f0f9ff;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #e0f2fe;--artifact-text: #0c4a6e;--artifact-border: #7dd3fc;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px}[data-artifact-theme=evidence],[data-artifact-theme=archival-dossier]{--artifact-primary: #991b1b;--artifact-accent: #b45309;--artifact-surface: #f1e5cb;--artifact-surface-elevated: #f8efe0;--artifact-surface-recessed: #e2d1ae;--artifact-text: #231b12;--artifact-border: #9c835e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px}[data-artifact-theme=espionage-microfiche]{--artifact-primary: #cbd5e1;--artifact-accent: #94a3b8;--artifact-surface: #161b22;--artifact-surface-elevated: #1e2530;--artifact-surface-recessed: #0f1318;--artifact-text: #e2e8f0;--artifact-border: #475569;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 3px}[data-artifact-theme=receipt]{--artifact-primary: #374151;--artifact-accent: #6b7280;--artifact-surface: #f9fafb;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #f3f4f6;--artifact-text: #111827;--artifact-border: #d1d5db;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 2px}[data-artifact-theme=newspaper]{--artifact-primary: #18181b;--artifact-accent: #71717a;--artifact-surface: #eae6dc;--artifact-surface-elevated: #f4f1ea;--artifact-surface-recessed: #dcd6c8;--artifact-text: #18181b;--artifact-border: #a19b8e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: Georgia, "Times New Roman", serif;--artifact-radius: 2px}[data-artifact-theme=polaroid]{--artifact-primary: #27272a;--artifact-accent: #d97706;--artifact-surface: #fafaf9;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #e7e5e4;--artifact-text: #1c1917;--artifact-border: #d6d3d1;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px}[data-artifact-theme=postcard]{--artifact-primary: #be123c;--artifact-accent: #1d4ed8;--artifact-surface: #fdf6e7;--artifact-surface-elevated: #fffdf7;--artifact-surface-recessed: #f1e4c9;--artifact-text: #292524;--artifact-border: #c7b299;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px}[data-artifact-theme=telegram]{--artifact-primary: #92400e;--artifact-accent: #b45309;--artifact-surface: #f5e6c4;--artifact-surface-elevated: #fcf2d9;--artifact-surface-recessed: #e7d2a4;--artifact-text: #291f14;--artifact-border: #a18150;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 3px}.cs-doc{position:relative;background:var(--artifact-surface);color:var(--artifact-text);border:1px solid var(--artifact-border);border-radius:var(--artifact-radius);font-family:var(--artifact-font-body);padding:20px 22px;line-height:1.62;box-sizing:border-box;overflow:hidden}[data-artifact-theme=evidence] .cs-doc,[data-artifact-theme=archival-dossier] .cs-doc,[data-artifact-theme=parchment] .cs-doc,[data-artifact-theme=parchment-cipher] .cs-doc,[data-artifact-theme=wanted] .cs-doc,[data-artifact-theme=bestiary] .cs-doc,[data-artifact-theme=pamphlet] .cs-doc,[data-artifact-theme=postcard] .cs-doc,[data-artifact-theme=telegram] .cs-doc,[data-artifact-theme=newspaper] .cs-doc{background-image:radial-gradient(rgba(82,58,28,.06) 1px,transparent 0),linear-gradient(180deg,#fffcf047,#a486581f);background-size:16px 16px,100% 100%;box-shadow:inset 0 0 36px #72522a29}[data-artifact-theme=ledger] .cs-doc{background-image:repeating-linear-gradient(180deg,transparent 0px,transparent 27px,color-mix(in srgb,var(--artifact-border) 22%,transparent) 27px,color-mix(in srgb,var(--artifact-border) 22%,transparent) 28px)}[data-artifact-theme=espionage-microfiche] .cs-doc,[data-artifact-theme=blueprint] .cs-doc,[data-artifact-theme=specimen] .cs-doc{background-image:linear-gradient(color-mix(in srgb,var(--artifact-text) 5%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--artifact-text) 5%,transparent) 1px,transparent 1px);background-size:24px 24px}[data-artifact-theme=cyber-crt] .cs-doc:after,[data-artifact-theme=crt] .cs-doc:after,[data-artifact-theme=netrunner-terminal] .cs-doc:after,[data-artifact-theme=netlog] .cs-doc:after,[data-artifact-theme=cctv] .cs-doc:after,[data-artifact-theme=holoboard] .cs-doc:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--artifact-primary) 6%,transparent) 0px,color-mix(in srgb,var(--artifact-primary) 6%,transparent) 1px,transparent 1px,transparent 3px)}.cs-doc-header{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px;padding-bottom:14px;margin-bottom:16px;border-bottom:2px solid var(--artifact-border)}.cs-doc-meta-left{min-width:0;flex:1 1 240px}.cs-doc-caseid{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--artifact-muted)}.cs-doc-title{margin:4px 0 6px;font-family:var(--artifact-font-display);font-size:18px;font-weight:700;letter-spacing:.04em;color:var(--artifact-text)}.cs-doc-byline{font-size:11px;color:var(--artifact-muted)}.cs-classification-stamp{display:inline-block;padding:4px 10px;border:2px solid var(--artifact-primary);border-radius:3px;color:var(--artifact-primary);font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;flex-shrink:0}[data-artifact-theme=evidence] .cs-classification-stamp,[data-artifact-theme=archival-dossier] .cs-classification-stamp,[data-artifact-theme=parchment] .cs-classification-stamp,[data-artifact-theme=parchment-cipher] .cs-classification-stamp,[data-artifact-theme=wanted] .cs-classification-stamp,[data-artifact-theme=telegram] .cs-classification-stamp{transform:rotate(-3deg);opacity:.88}.cs-block-heading{margin:18px 0 8px;font-family:var(--artifact-font-display);font-weight:700;letter-spacing:.06em;color:var(--artifact-primary);border-bottom:1px dashed color-mix(in srgb,var(--artifact-border) 65%,transparent);padding-bottom:4px}.cs-block-heading--1{font-size:17px}.cs-block-heading--2{font-size:14px}.cs-block-heading--3{font-size:12.5px}.cs-block-paragraph{margin:0 0 12px;font-size:13px}.cs-kv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px 14px;padding:10px 12px;margin-bottom:14px;background:var(--artifact-surface-recessed);border:1px solid color-mix(in srgb,var(--artifact-border) 65%,transparent);border-radius:var(--artifact-radius)}.cs-kv-item{display:flex;flex-direction:column;gap:2px;font-size:12px}.cs-kv-key{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--artifact-muted)}.cs-span{position:relative;display:inline;padding:1px 4px;border-radius:2px;transition:background-color .22s ease,color .22s ease,border-color .22s ease}button.cs-span{font:inherit;line-height:inherit;letter-spacing:inherit;text-align:inherit;vertical-align:baseline;border:0;margin:0;background:transparent;-moz-appearance:none;appearance:none;-webkit-appearance:none}button.cs-span:focus-visible{outline:2px solid var(--artifact-accent, #f59e0b);outline-offset:1px}.cs-span--locked{cursor:pointer;-webkit-user-select:none;user-select:none}.cs-span--redacted.cs-span--locked{background:#111;color:#111;box-shadow:0 0 0 1px #00000059}.cs-span--redacted.cs-span--locked:after{content:" [REDACTED]";color:#ffffff6b;font-size:10px;letter-spacing:.08em}.cs-span--password.cs-span--locked{background:color-mix(in srgb,var(--artifact-accent) 22%,var(--artifact-surface-recessed));color:var(--artifact-accent);border:1px dashed var(--artifact-accent)}.cs-span--password.cs-span--locked:before{content:"🔒 ";font-size:11px}.cs-span--corrupted.cs-span--locked{background:color-mix(in srgb,var(--artifact-primary) 18%,var(--artifact-surface-recessed));color:var(--artifact-primary);border:1px solid color-mix(in srgb,var(--artifact-primary) 65%,transparent);letter-spacing:.04em;animation:cs-corrupt-flicker 2.2s infinite steps(2,end)}@keyframes cs-corrupt-flicker{0%,92%,to{opacity:1}94%{opacity:.65}97%{opacity:.85}}.cs-span--unlocked{background:color-mix(in srgb,var(--artifact-primary) 12%,transparent);border-bottom:1px dotted color-mix(in srgb,var(--artifact-primary) 55%,transparent)}.cs-span--just-revealed{animation:cs-peel-reveal .62s cubic-bezier(.22,1,.36,1)}@keyframes cs-peel-reveal{0%{background:#111;color:transparent;clip-path:inset(0 0 0 0)}45%{background:var(--artifact-accent);color:var(--artifact-surface)}to{background:color-mix(in srgb,var(--artifact-primary) 12%,transparent);color:var(--artifact-text)}}.cs-transcript-controls{display:flex;align-items:center;gap:10px;padding:8px 12px;margin-bottom:12px;background:var(--artifact-surface-recessed);border:1px solid var(--artifact-border);border-radius:var(--artifact-radius);font-size:12px}.cs-transcript-play-btn{padding:4px 10px;border-radius:var(--artifact-radius);border:1px solid var(--artifact-primary);background:color-mix(in srgb,var(--artifact-primary) 18%,transparent);color:var(--artifact-primary);font-family:inherit;font-size:11px;font-weight:700;cursor:pointer}.cs-transcript-line{display:grid;grid-template-columns:56px 1fr;gap:6px 12px;padding:10px 12px;margin-bottom:8px;border-left:3px solid color-mix(in srgb,var(--artifact-border) 60%,transparent);background:color-mix(in srgb,var(--artifact-surface-recessed) 55%,transparent);border-radius:0 var(--artifact-radius) var(--artifact-radius) 0;font-size:12.5px;transition:border-color .18s ease,background-color .18s ease}.cs-transcript-line.is-active{border-left-color:var(--artifact-primary);background:color-mix(in srgb,var(--artifact-primary) 12%,var(--artifact-surface-elevated))}.cs-transcript-ts{font-size:11px;color:var(--artifact-muted);font-variant-numeric:tabular-nums}.cs-transcript-speaker{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--artifact-accent);margin-bottom:3px}.cs-waveform{display:flex;align-items:flex-end;gap:2px;height:20px;margin-top:6px}.cs-waveform-bar{flex:1 1 0;min-width:2px;background:color-mix(in srgb,var(--artifact-primary) 45%,transparent);border-radius:1px;transform-origin:bottom;transition:background-color .16s ease}.cs-transcript-line.is-active .cs-waveform-bar{background:var(--artifact-primary);animation:cs-wave-pulse .52s ease-in-out infinite alternate;animation-delay:calc(var(--bar-idx, 0) * 35ms)}@keyframes cs-wave-pulse{0%{transform:scaleY(.45)}to{transform:scaleY(1.12)}}.cs-bsync{width:244px;padding:10px;background:var(--artifact-surface-elevated, var(--artifact-surface));color:var(--artifact-text);border:1px solid var(--artifact-border);border-radius:var(--artifact-radius, 6px);box-shadow:0 12px 32px #00000073;font-family:ui-monospace,Cascadia Code,Consolas,monospace;box-sizing:border-box;-webkit-user-select:none;user-select:none}.cs-bsync-header{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px}.cs-bsync-title-wrap{display:flex;align-items:center;gap:6px;min-width:0}.cs-bsync-title{font-size:11px;font-weight:700;letter-spacing:.1em;color:var(--artifact-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cs-bsync-mode{font-size:9px;padding:1px 4px;border:1px solid var(--artifact-border);border-radius:3px;color:var(--artifact-accent)}.cs-bsync-actions{display:flex;align-items:center;gap:4px}.cs-bsync-icon-btn{width:22px;height:22px;padding:0;display:inline-flex;align-items:center;justify-content:center;background:var(--artifact-surface-recessed, var(--artifact-surface));color:var(--artifact-text);border:1px solid var(--artifact-border);border-radius:3px;font-size:12px;cursor:pointer}.cs-bsync-icon-btn:hover{border-color:var(--artifact-primary);color:var(--artifact-primary)}.cs-bsync-status{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;padding:6px 8px;background:var(--artifact-surface-recessed, var(--artifact-surface));border:1px solid color-mix(in srgb,var(--artifact-border) 70%,transparent);border-radius:4px}.cs-bsync-sequence{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.cs-bsync-slot{display:inline-flex;align-items:center;justify-content:center;width:30px;height:24px;font-size:11px;font-weight:700;border:1px dashed var(--artifact-border);border-radius:3px;color:var(--artifact-muted)}.cs-bsync-slot.is-next{border-style:solid;border-color:var(--artifact-accent);color:var(--artifact-accent)}.cs-bsync-slot.is-matched{border-style:solid;border-color:var(--artifact-primary);background:color-mix(in srgb,var(--artifact-primary) 24%,transparent);color:var(--artifact-primary)}.cs-bsync-ring{width:36px;height:36px;flex-shrink:0}.cs-bsync-ring-track{fill:none;stroke:color-mix(in srgb,var(--artifact-border) 55%,transparent);stroke-width:3}.cs-bsync-ring-fill{fill:none;stroke:var(--artifact-primary);stroke-width:3;stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset .22s ease}.cs-bsync-ring-text{fill:var(--artifact-text);font-size:9px;font-weight:700}.cs-bsync-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px}.cs-bsync-cell{height:34px;border:1px solid color-mix(in srgb,var(--artifact-border) 75%,transparent);border-radius:3px;background:var(--artifact-surface);color:var(--artifact-text);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;transition:background-color .12s ease,border-color .12s ease,transform 90ms ease}.cs-bsync-cell:hover:not(:disabled){border-color:var(--artifact-accent);transform:translateY(-1px)}.cs-bsync-cell.is-axis{background:color-mix(in srgb,var(--artifact-accent) 16%,var(--artifact-surface));border-color:var(--artifact-accent)}.cs-bsync-cell.is-matched{background:color-mix(in srgb,var(--artifact-primary) 26%,var(--artifact-surface));border-color:var(--artifact-primary);color:var(--artifact-primary);cursor:default}.cs-bsync-cell:disabled{opacity:.48;cursor:not-allowed}.cs-bsync-footer{display:flex;align-items:center;justify-content:space-between;font-size:10px;letter-spacing:.06em;color:var(--artifact-muted)}.cs-bsync-footer.is-success{color:var(--artifact-primary);font-weight:700;justify-content:center}.cs-bsync-footer.is-error{color:#f87171;font-weight:700;justify-content:center}.cs-bsync-pips{display:inline-flex;gap:4px}.cs-bsync-pip{width:8px;height:8px;border-radius:50%;background:var(--artifact-primary)}.cs-bsync-pip.is-lost{background:#ef4444;opacity:.35}.cs-shake{animation:cs-shake-anim .28s ease-in-out}@keyframes cs-shake-anim{0%,to{transform:translate(0)}20%{transform:translate(-5px)}40%{transform:translate(5px)}60%{transform:translate(-3px)}80%{transform:translate(3px)}}.cs-pass-popover{width:244px;padding:10px;background:var(--artifact-surface-elevated, var(--artifact-surface));color:var(--artifact-text);border:1px solid var(--artifact-accent);border-radius:var(--artifact-radius, 6px);box-shadow:0 12px 32px #00000073;font-family:ui-monospace,Cascadia Code,Consolas,monospace;font-size:12px;box-sizing:border-box}.cs-pass-popover-hint{font-size:11px;color:var(--artifact-muted);margin:4px 0 8px}.cs-pass-popover-row{display:flex;gap:6px}.cs-pass-input{flex:1 1 auto;min-width:0;padding:5px 7px;background:var(--artifact-surface-recessed, var(--artifact-surface));color:var(--artifact-text);border:1px solid var(--artifact-border);border-radius:3px;font-family:inherit;font-size:12px}.cs-pass-submit{padding:5px 9px;border:1px solid var(--artifact-primary);border-radius:3px;background:color-mix(in srgb,var(--artifact-primary) 20%,transparent);color:var(--artifact-primary);font-family:inherit;font-size:11px;font-weight:700;cursor:pointer}.cs-pass-error{margin-top:6px;font-size:11px;color:#f87171}', ky = ':root,:host{--ta-bg: #09090b;--ta-surface: #18181b;--ta-surface-elevated: #27272a;--ta-surface-recessed: #0f0f12;--ta-border: #27272a;--ta-border-strong: #3f3f46;--ta-text: #f4f4f5;--ta-text-muted: #a1a1aa;--ta-text-subtle: #71717a;--ta-accent: #f59e0b;--ta-accent-hover: #fbbf24;--ta-accent-soft: rgba(245, 158, 11, .14);--ta-accent-border: rgba(245, 158, 11, .45);--ta-accent-contrast: #09090b;--ta-live: #10b981;--ta-live-hover: #34d399;--ta-live-soft: rgba(16, 185, 129, .15);--ta-live-border: rgba(16, 185, 129, .45);--ta-danger: #f43f5e;--ta-danger-soft: rgba(244, 63, 94, .14);--ta-danger-border: rgba(244, 63, 94, .45);--ta-font-sans: "Inter", "Noto Sans Thai", system-ui, -apple-system, sans-serif;--ta-font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;--ta-topbar-height: 48px;--ta-radius-sm: 4px;--ta-radius-md: 6px;--ta-radius-lg: 10px}*{box-sizing:border-box}:host,html,body,#root{margin:0;padding:0;height:100%;background:var(--ta-bg);color:var(--ta-text);font-family:var(--ta-font-sans)}.studio-shell{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--ta-bg);color:var(--ta-text);font-family:var(--ta-font-sans);overflow:hidden}.studio-topbar{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px;min-height:var(--ta-topbar-height);padding:6px 12px;background:var(--ta-surface);border-bottom:1px solid var(--ta-border);flex-shrink:0}.studio-topbar--split{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}@media(max-width:1080px){.studio-topbar{display:flex;flex-wrap:wrap;justify-content:space-between}}.studio-topbar-left{display:flex;align-items:center;gap:8px;min-width:0}.studio-topbar-center{display:flex;align-items:center;justify-content:center;gap:4px}.studio-topbar-right{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}.studio-brand{display:inline-flex;align-items:center;gap:7px;flex-shrink:0}.studio-brand-icon{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:var(--ta-radius-md);background:var(--ta-accent-soft);border:1px solid var(--ta-accent-border);color:var(--ta-accent)}.studio-brand h1{margin:0;font-size:13px;font-weight:700;letter-spacing:.04em;color:var(--ta-text);white-space:nowrap}.studio-divider{width:1px;height:18px;background:var(--ta-border-strong);flex-shrink:0}.studio-doc-select{max-width:220px;min-width:120px;text-overflow:ellipsis}.studio-badge{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:600;padding:2px 6px;border-radius:var(--ta-radius-sm);background:var(--ta-surface-elevated);color:var(--ta-text-muted);border:1px solid var(--ta-border-strong);font-family:var(--ta-font-mono);white-space:nowrap}.studio-badge--accent,.studio-badge--warn{background:var(--ta-accent-soft);color:var(--ta-accent-hover);border-color:var(--ta-accent-border)}.studio-badge--ok{background:var(--ta-live-soft);color:var(--ta-live-hover);border-color:var(--ta-live-border)}.studio-badge--danger{background:var(--ta-danger-soft);color:var(--ta-danger);border-color:var(--ta-danger-border)}.studio-mode-tabs{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:var(--ta-radius-md);background:var(--ta-bg);border:1px solid var(--ta-border)}.studio-mode-tab{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:var(--ta-radius-sm);border:1px solid transparent;background:transparent;color:var(--ta-text-muted);font-size:12px;font-weight:600;font-family:inherit;cursor:pointer;transition:color .14s ease,background-color .14s ease,border-color .14s ease;white-space:nowrap}.studio-mode-tab:hover{color:var(--ta-text);background:var(--ta-surface)}.studio-mode-tab.is-active{background:var(--ta-surface-elevated);border-color:var(--ta-border-strong);color:var(--ta-text)}.studio-mode-tab.is-active.is-live{background:var(--ta-live-soft);border-color:var(--ta-live-border);color:var(--ta-live-hover)}.studio-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:30px;padding:0 10px;border-radius:var(--ta-radius-md);border:1px solid var(--ta-border-strong);background:var(--ta-surface-elevated);color:var(--ta-text);font-size:12px;font-weight:600;font-family:inherit;cursor:pointer;white-space:nowrap;transition:border-color .14s ease,background-color .14s ease,color .14s ease}.studio-btn:hover:not(:disabled){border-color:var(--ta-accent-border);background:#323236}.studio-btn:focus-visible,.studio-mode-tab:focus-visible,.studio-select:focus-visible,.studio-input:focus-visible,.studio-textarea:focus-visible{outline:2px solid var(--ta-accent);outline-offset:1px}.studio-btn:disabled{opacity:.42;cursor:not-allowed}.studio-btn--icon{width:30px;padding:0}.studio-btn--primary{border-color:var(--ta-accent);background:var(--ta-accent);color:var(--ta-accent-contrast)}.studio-btn--primary:hover:not(:disabled){border-color:var(--ta-accent-hover);background:var(--ta-accent-hover)}.studio-btn--accent-soft{border-color:var(--ta-accent-border);background:var(--ta-accent-soft);color:var(--ta-accent-hover)}.studio-btn--accent-soft:hover:not(:disabled){border-color:var(--ta-accent);background:#f59e0b38}.studio-btn--live{border-color:var(--ta-live);background:var(--ta-live);color:#052e16}.studio-btn--live:hover:not(:disabled){border-color:var(--ta-live-hover);background:var(--ta-live-hover)}.studio-btn--live-soft{border-color:var(--ta-live-border);background:var(--ta-live-soft);color:var(--ta-live-hover)}.studio-btn--live-soft:hover:not(:disabled){border-color:var(--ta-live);background:#10b9813d}.studio-btn--live-toggle{border-color:#10b98173;background:#10b9811f;color:#6ee7b7}.studio-btn--live-toggle:hover:not(:disabled){border-color:#10b981;background:#10b98138;color:#a7f3d0}.studio-btn--live-toggle.is-active{border-color:#34d399;background:#10b981;color:#09090b;box-shadow:0 0 0 1px #34d39959}.studio-btn--live-toggle.is-active:hover:not(:disabled){border-color:#6ee7b7;background:#34d399;color:#09090b}.studio-btn--dirty{border-color:var(--ta-accent);background:var(--ta-accent-soft);color:var(--ta-accent-hover)}.studio-btn--dirty:hover:not(:disabled){border-color:var(--ta-accent-hover);background:#f59e0b3d}.studio-btn--danger{border-color:var(--ta-danger-border);background:var(--ta-danger-soft);color:#fda4af}.studio-btn--danger:hover:not(:disabled){border-color:var(--ta-danger);background:#f43f5e3d;color:#ffe4e6}.studio-btn--sm{height:25px;padding:0 8px;font-size:11px;border-radius:var(--ta-radius-sm)}.studio-btn--sm.studio-btn--icon{width:25px;padding:0}.studio-select,.studio-input,.studio-textarea{background:var(--ta-bg);color:var(--ta-text);border:1px solid var(--ta-border-strong);border-radius:var(--ta-radius-md);padding:5px 8px;font-size:12.5px;font-family:inherit;transition:border-color .14s ease}.studio-select{height:30px;padding:0 8px}.studio-select:hover,.studio-input:hover,.studio-textarea:hover{border-color:#52525b}.studio-textarea{width:100%;resize:vertical;min-height:68px;font-family:var(--ta-font-mono);line-height:1.5}.studio-banner-error{padding:7px 14px;background:var(--ta-danger-soft);border-bottom:1px solid var(--ta-danger-border);color:#fecdd3;font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-shrink:0}.studio-banner-info{padding:7px 14px;background:var(--ta-live-soft);border-bottom:1px solid var(--ta-live-border);color:#a7f3d0;font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-shrink:0}.studio-split{display:grid;grid-template-columns:minmax(380px,1fr) minmax(380px,1.05fr);flex:1 1 auto;min-height:0}@media(max-width:960px){.studio-split{grid-template-columns:1fr;overflow-y:auto}}.studio-pane{display:flex;flex-direction:column;min-height:0;overflow-y:auto;padding:16px;gap:14px}.studio-pane--editor{border-right:1px solid var(--ta-border);background:var(--ta-surface-recessed)}.studio-pane-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:3px;border-radius:var(--ta-radius-md);background:var(--ta-bg);border:1px solid var(--ta-border);flex-shrink:0}.studio-pane-tab{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 10px;border-radius:var(--ta-radius-sm);border:1px solid transparent;background:transparent;color:var(--ta-text-muted);font-size:12px;font-weight:600;font-family:inherit;cursor:pointer;transition:color .14s ease,background-color .14s ease,border-color .14s ease}.studio-pane-tab:hover{color:var(--ta-text);background:var(--ta-surface)}.studio-pane-tab.is-active{background:var(--ta-surface-elevated);border-color:var(--ta-border-strong);color:var(--ta-text)}.studio-pane-tab:focus-visible{outline:2px solid var(--ta-accent);outline-offset:1px}.studio-design-tab-card{background:var(--ta-surface);border:1px solid var(--ta-border);border-radius:var(--ta-radius-lg);padding:12px 14px}.studio-pane--preview{background:var(--ta-bg)}.studio-card{background:var(--ta-surface);border:1px solid var(--ta-border);border-radius:var(--ta-radius-lg);padding:12px 14px}.studio-card--accent{border-color:var(--ta-accent-border)}.studio-card-title{margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ta-text-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.studio-form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.studio-field{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:500;color:var(--ta-text-muted)}.studio-block-card{background:var(--ta-surface-recessed);border:1px solid var(--ta-border);border-radius:var(--ta-radius-md);padding:10px;margin-bottom:10px}.studio-block-card:last-child{margin-bottom:0}.studio-block-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:11px;color:var(--ta-text-muted)}.studio-highlighter-bar{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:7px 9px;margin-top:6px;border-radius:var(--ta-radius-md);background:var(--ta-surface);border:1px solid var(--ta-border);font-size:11px}.studio-span-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 6px 3px 8px;border-radius:var(--ta-radius-sm);background:var(--ta-surface-elevated);border:1px solid var(--ta-border-strong);color:var(--ta-text);font-size:11px;margin:0 6px 6px 0}.studio-preview-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.studio-gm-sim{background:var(--ta-surface);border:1px solid var(--ta-border);border-radius:var(--ta-radius-lg);padding:12px 14px}.studio-gm-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--ta-border);font-size:12px}.studio-gm-row:last-child{border-bottom:none}.studio-recipients{display:flex;flex-wrap:wrap;gap:8px 14px;font-size:12.5px;color:var(--ta-text)}.studio-check{display:inline-flex;align-items:center;gap:6px;cursor:pointer}.studio-muted{font-size:11.5px;color:var(--ta-text-muted)}.studio-popover-overlay{margin-top:12px;display:flex;justify-content:center}.studio-live-secondary-header{display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap}.studio-live-secondary-title-wrap{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}.studio-live-secondary-actions{display:flex;align-items:center;gap:.5rem;flex-shrink:0}.studio-live-span-list{display:flex;flex-direction:column}.studio-live-span-row{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.625rem 0;border-top:1px solid #27272a;font-size:12px;flex-wrap:wrap}.studio-live-span-row:first-child{border-top:none;padding-top:.125rem}.studio-live-span-row:last-child{padding-bottom:0}.studio-live-span-meta{min-width:0;flex:1 1 240px}.studio-live-span-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.studio-live-span-controls{display:flex;align-items:center;gap:6px;flex-shrink:0}';
var Ir = { exports: {} }, ji = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ip;
function Uy() {
  if (Ip) return ji;
  Ip = 1;
  var r = Symbol.for("react.transitional.element"), s = Symbol.for("react.fragment");
  function c(o, g, S) {
    var v = null;
    if (S !== void 0 && (v = "" + S), g.key !== void 0 && (v = "" + g.key), "key" in g) {
      S = {};
      for (var p in g)
        p !== "key" && (S[p] = g[p]);
    } else S = g;
    return g = S.ref, {
      $$typeof: r,
      type: o,
      key: v,
      ref: g !== void 0 ? g : null,
      props: S
    };
  }
  return ji.Fragment = s, ji.jsx = c, ji.jsxs = c, ji;
}
var $p;
function Hy() {
  return $p || ($p = 1, Ir.exports = Uy()), Ir.exports;
}
var d = Hy();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const By = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ly = (r) => r.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (s, c, o) => o ? o.toUpperCase() : c.toLowerCase()
), Fp = (r) => {
  const s = Ly(r);
  return s.charAt(0).toUpperCase() + s.slice(1);
}, mh = (...r) => r.filter((s, c, o) => !!s && s.trim() !== "" && o.indexOf(s) === c).join(" ").trim();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var qy = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gy = Q.forwardRef(
  ({
    color: r = "currentColor",
    size: s = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: o,
    className: g = "",
    children: S,
    iconNode: v,
    ...p
  }, y) => Q.createElement(
    "svg",
    {
      ref: y,
      ...qy,
      width: s,
      height: s,
      stroke: r,
      strokeWidth: o ? Number(c) * 24 / Number(s) : c,
      className: mh("lucide", g),
      ...p
    },
    [
      ...v.map(([_, A]) => Q.createElement(_, A)),
      ...Array.isArray(S) ? S : [S]
    ]
  )
);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xt = (r, s) => {
  const c = Q.forwardRef(
    ({ className: o, ...g }, S) => Q.createElement(Gy, {
      ref: S,
      iconNode: s,
      className: mh(
        `lucide-${By(Fp(r))}`,
        `lucide-${r}`,
        o
      ),
      ...g
    })
  );
  return c.displayName = Fp(r), c;
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yy = [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
], Vy = Xt("align-left", Yy);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xy = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
], Qy = Xt("arrow-left", Xy);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zy = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ky = Xt("check", Zy);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jy = [
  ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
  ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }]
], Wp = Xt("cpu", Jy);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Iy = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
], $y = Xt("download", Iy);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fy = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], Pp = Xt("eye-off", Fy);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wy = [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M3 15h6", key: "4e2qda" }],
  ["path", { d: "M6 12v6", key: "1u72j0" }]
], th = Xt("file-plus-2", Wy);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Py = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], tg = Xt("file-text", Py);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eg = [
  ["path", { d: "M6 12h12", key: "8npq4p" }],
  ["path", { d: "M6 20V4", key: "1w1bmo" }],
  ["path", { d: "M18 20V4", key: "o2hl4u" }]
], ag = Xt("heading", eg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lg = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
], rs = Xt("lock-open", lg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ng = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], wn = Xt("lock", ng);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ig = [
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  [
    "path",
    {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }
  ]
], ug = Xt("palette", ig);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sg = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], cg = Xt("pause", sg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rg = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], og = Xt("play", rg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fg = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], dg = Xt("plus", fg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mg = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Pr = Xt("radio", mg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pg = [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
], hg = Xt("redo-2", pg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vg = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], yg = Xt("save", vg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gg = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
], bg = Xt("shield", gg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xg = [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }]
], Sg = Xt("table", xg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eg = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], ph = Xt("trash-2", Eg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tg = [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
], Cg = Xt("undo-2", Tg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ng = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
], Ag = Xt("upload", Ng);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zg = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
], _g = Xt("volume-2", zg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mg = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
], Og = Xt("volume-x", Mg);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dg = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Dn = Xt("x", Dg), io = Object.freeze(["primary", "accent", "surface", "text", "border"]), jg = Object.freeze([
  // Fantasy & Dark Occult (12)
  "parchment",
  "brass-alchemy",
  "arcane-stone",
  "obsidian-vault",
  "tavern-wood",
  "specimen",
  "wanted",
  "blueprint",
  "bestiary",
  "tablet",
  "pamphlet",
  "ledger",
  // Sci-Fi & Cyberpunk (12)
  "cyber-crt",
  "rusted-boiler",
  "phone",
  "netlog",
  "holoboard",
  "memo",
  "laptop",
  "cctv",
  "datashard",
  "contract",
  "pass",
  "medical",
  // Universal & Analog (7)
  "evidence",
  "espionage-microfiche",
  "receipt",
  "newspaper",
  "polaroid",
  "postcard",
  "telegram"
]), to = Object.freeze({
  "archival-dossier": "evidence",
  "netrunner-terminal": "cyber-crt",
  "parchment-cipher": "parchment",
  "weathered-metal": "rusted-boiler",
  crt: "cyber-crt"
}), os = "evidence", hh = new Set(jg);
function eh(r) {
  if (typeof r != "string") return !1;
  const s = r.trim();
  return hh.has(s) || Object.prototype.hasOwnProperty.call(to, s);
}
function kn(r) {
  if (typeof r != "string") return os;
  const s = r.trim();
  return hh.has(s) ? s : Object.prototype.hasOwnProperty.call(to, s) ? to[s] : os;
}
function Rt(r, s, c, o) {
  return Object.freeze({
    id: r,
    label: s,
    category: c,
    description: o,
    libraryBaseTheme: r
  });
}
const cs = Object.freeze([
  // Fantasy & Dark Occult (12)
  Rt("parchment", "Parchment Scroll", "fantasy", "Aged vellum paper, crimson wax accents, and classic serif calligraphy."),
  Rt("brass-alchemy", "Brass Alchemy", "fantasy", "Warm dark obsidian inlaid with tarnished brass and alchemical amber."),
  Rt("arcane-stone", "Arcane Stone", "fantasy", "Deep slate monolith etched with violet and celestial azure runes."),
  Rt("obsidian-vault", "Obsidian Vault", "fantasy", "Pitch obsidian lacquer trimmed with crimson seal and gilded amber."),
  Rt("tavern-wood", "Tavern Wood", "fantasy", "Dark timber notice board with warm iron tacks and parchment trim."),
  Rt("specimen", "Anatomical Specimen", "fantasy", "Dark field dossier with amber specimen grid and alchemical markings."),
  Rt("wanted", "Wanted Poster", "fantasy", "Heavy woodcut bounty notice on sun-baked tavern parchment."),
  Rt("blueprint", "Alchemical Blueprint", "fantasy", "Prussian-blue cyanotype drafting sheet with crisp technical white lines."),
  Rt("bestiary", "Monster Bestiary", "fantasy", "Field naturalist manuscript with sage-stained parchment and crimson notes."),
  Rt("tablet", "Carved Stone Tablet", "fantasy", "Weathered limestone stele with chiseled ochre and mossy crevices."),
  Rt("pamphlet", "Broadsheet Pamphlet", "fantasy", "Cheap woodblock street tract printed in soot ink and vermilion."),
  Rt("ledger", "Merchant Ledger", "fantasy", "Ruled accounting folio with emerald ink columns and crimson tallies."),
  // Sci-Fi & Cyberpunk (12)
  Rt("cyber-crt", "Cyber CRT Terminal", "scifi", "Phosphor green-and-cyan CRT terminal with crisp monospace readout."),
  Rt("rusted-boiler", "Rusted Boiler / Metal", "scifi", "Weathered industrial bulkhead steel with oxidized rust and hazard amber."),
  Rt("phone", "Mobile Comms / Phone", "scifi", "Sleek dark-glass mobile interface with electric blue message highlights."),
  Rt("netlog", "Net Breach Log", "scifi", "High-contrast crimson intrusion console for system alerts and logs."),
  Rt("holoboard", "Holo Display", "scifi", "Translucent cyan-violet holographic projection frame."),
  Rt("memo", "Corporate Memo", "scifi", "Sterile corporate internal dispatch in cool slate and cobalt."),
  Rt("laptop", "Workstation OS", "scifi", "Modern dark desktop window with indigo window chrome."),
  Rt("cctv", "CCTV Feed", "scifi", "Low-light monochrome surveillance feed with recording-red telemetry."),
  Rt("datashard", "Encrypted Datashard", "scifi", "Cyberpunk yellow-on-carbon neural shard readout."),
  Rt("contract", "Fixer Contract", "scifi", "High-stakes black-market job dossier in neon magenta and charcoal."),
  Rt("pass", "Security Pass", "scifi", "Laminated clearance badge in crisp teal and white."),
  Rt("medical", "Med-Bay Biometric", "scifi", "Clinical diagnostic monitor in sterile ice-white and vitals teal."),
  // Universal & Analog (7)
  Rt("evidence", "Archival Evidence Dossier", "universal", "Manila casefile folder with crimson classification stamp and typewriter ink."),
  Rt("espionage-microfiche", "Espionage Microfiche", "universal", "Cold-war negative film reader in steel-blue slate and crisp silver ink."),
  Rt("receipt", "Thermal Receipt", "universal", "Faded thermal paper slip with dot-matrix monospace ink."),
  Rt("newspaper", "Broadsheet Newspaper", "universal", "Newsprint grey-cream broadsheet with bold editorial masthead ink."),
  Rt("polaroid", "Instant Polaroid", "universal", "Glossy off-white instant photo border with darkroom charcoal notes."),
  Rt("postcard", "Vintage Postcard", "universal", "Warm cream travel postcard with airmail crimson and postage navy."),
  Rt("telegram", "Telegraph Dispatch", "universal", "Ochre-tinted Western wire slip with bold stamped telegraph ink.")
]);
Object.freeze(
  Object.fromEntries(cs.map((r) => [r.id, r]))
);
const Rg = /^[#(),.%+\-\w\s/'"]+$/;
function uo(r) {
  if (typeof r != "string") return null;
  const s = r.trim();
  return !s || s.length > 120 || !Rg.test(s) || /url\s*\(|expression\s*\(|javascript:/i.test(s) ? null : s;
}
function wg(r) {
  if (!r || typeof r != "object" || Array.isArray(r)) return;
  const s = {};
  let c = !1;
  for (const o of io) {
    const g = uo(r[o]);
    g && (s[o] = g, c = !0);
  }
  return c ? s : void 0;
}
function kg(r) {
  if (!r) return {};
  const s = {};
  for (const c of io) {
    const o = uo(r[c]);
    o && (s[`--artifact-${c}`] = o);
  }
  return s;
}
const jn = "casefile.v1", Ug = /* @__PURE__ */ new Set([
  "dossier",
  "audio-transcript",
  "incident-log"
]), Hg = /* @__PURE__ */ new Set(["redacted", "password", "corrupted"]), Bg = /* @__PURE__ */ new Set(["gm", "passphrase", "decrypt"]);
function La(r) {
  return !!r && typeof r == "object" && !Array.isArray(r);
}
function $r(r, s, c, o) {
  if (!Array.isArray(r))
    return o.push(`${s} must be an array of text segments.`), [];
  const g = [];
  return r.forEach((S, v) => {
    if (!La(S)) {
      o.push(`${s}[${v}] must be an object.`);
      return;
    }
    if (S.kind === "text") {
      if (typeof S.text != "string") {
        o.push(`${s}[${v}].text must be a string.`);
        return;
      }
      g.push({ kind: "text", text: S.text });
    } else if (S.kind === "span") {
      if (typeof S.spanId != "string" || !S.spanId.trim()) {
        o.push(`${s}[${v}].spanId must be a non-empty string.`);
        return;
      }
      if (!c.has(S.spanId)) {
        o.push(
          `${s}[${v}].spanId "${S.spanId}" does not exist in document.spans.`
        );
        return;
      }
      if (typeof S.text != "string") {
        o.push(`${s}[${v}].text must be a string.`);
        return;
      }
      g.push({ kind: "span", spanId: S.spanId, text: S.text });
    } else
      o.push(`${s}[${v}].kind must be "text" or "span".`);
  }), g;
}
function Lg(r, s, c) {
  if (!La(r)) {
    c.push(`${s} must be an object.`);
    return;
  }
  const o = r.mode;
  o !== "free" && o !== "row-col" && c.push(`${s}.mode must be "free" or "row-col".`);
  const g = r.sequenceLength;
  g !== 3 && g !== 4 && c.push(`${s}.sequenceLength must be 3 or 4.`), (r.gridSize ?? 4) !== 4 && c.push(`${s}.gridSize must be 4.`);
  const v = typeof r.maxStrikes == "number" && Number.isFinite(r.maxStrikes) && r.maxStrikes >= 1 ? Math.floor(r.maxStrikes) : 3, p = typeof r.cooldownMs == "number" && Number.isFinite(r.cooldownMs) && r.cooldownMs >= 500 ? Math.floor(r.cooldownMs) : 5e3, y = typeof r.seed == "number" && Number.isFinite(r.seed) ? Math.floor(r.seed) : 1337;
  return {
    mode: o === "row-col" ? "row-col" : "free",
    sequenceLength: g === 4 ? 4 : 3,
    gridSize: 4,
    maxStrikes: v,
    cooldownMs: p,
    seed: y
  };
}
function so(r) {
  const s = [];
  if (!La(r))
    return { ok: !1, errors: ["Casefile root must be a JSON object."] };
  r.schemaVersion !== jn && s.push(
    `schemaVersion must be "${jn}" (got "${String(r.schemaVersion)}").`
  ), (typeof r.documentType != "string" || !Ug.has(r.documentType)) && s.push(
    'documentType must be one of "dossier", "audio-transcript", or "incident-log".'
  );
  const c = r.metadata;
  let o = {
    id: "",
    title: "",
    classificationLevel: "UNCLASSIFIED",
    theme: os,
    author: "",
    timestamp: "",
    caseId: ""
  };
  if (!La(c))
    s.push("metadata must be an object.");
  else {
    const p = [
      "id",
      "title",
      "classificationLevel",
      "author",
      "timestamp",
      "caseId"
    ];
    for (const _ of p)
      typeof c[_] != "string" && s.push(`metadata.${_} must be a string.`);
    typeof c.id == "string" && !c.id.trim() && s.push("metadata.id must not be empty."), typeof c.title == "string" && !c.title.trim() && s.push("metadata.title must not be empty."), (typeof c.theme != "string" || !eh(c.theme)) && s.push(
      `metadata.theme "${String(c.theme)}" is not a recognized Tabletop Artifacts theme ID or legacy alias.`
    );
    let y;
    if (c.customCssVars !== void 0 && c.customCssVars !== null)
      if (!La(c.customCssVars))
        s.push("metadata.customCssVars must be an object when provided.");
      else {
        const _ = {};
        let A = !1;
        for (const h of io) {
          const T = c.customCssVars[h];
          if (T == null || T === "") continue;
          const q = uo(T);
          q ? (_[h] = q, A = !0) : s.push(`metadata.customCssVars.${h} must be a valid CSS color value.`);
        }
        A && (y = _);
      }
    o = {
      id: typeof c.id == "string" ? c.id.trim() : "",
      title: typeof c.title == "string" ? c.title.trim() : "",
      classificationLevel: typeof c.classificationLevel == "string" && c.classificationLevel.trim() || "UNCLASSIFIED",
      theme: eh(
        typeof c.theme == "string" ? c.theme : void 0
      ) ? kn(c.theme) : os,
      ...y ? { customCssVars: y } : {},
      author: typeof c.author == "string" ? c.author : "",
      timestamp: typeof c.timestamp == "string" ? c.timestamp : "",
      caseId: typeof c.caseId == "string" ? c.caseId : ""
    };
  }
  const g = {}, S = /* @__PURE__ */ new Set();
  if (!La(r.spans))
    s.push("spans must be an object map.");
  else
    for (const [p, y] of Object.entries(r.spans)) {
      if (!La(y)) {
        s.push(`spans.${p} must be an object.`);
        continue;
      }
      const _ = typeof y.id == "string" && y.id.trim() ? y.id : p;
      if (_ !== p && s.push(`spans.${p}.id ("${_}") must match its map key "${p}".`), typeof y.type != "string" || !Hg.has(y.type)) {
        s.push(`spans.${p}.type must be "redacted", "password", or "corrupted".`);
        continue;
      }
      typeof y.locked != "boolean" && s.push(`spans.${p}.locked must be a boolean.`);
      const A = y.unlockedBy === null || y.unlockedBy === void 0 ? null : Bg.has(String(y.unlockedBy)) ? y.unlockedBy : (s.push(`spans.${p}.unlockedBy is invalid.`), null), h = y.unlockedAt === null || y.unlockedAt === void 0 ? null : typeof y.unlockedAt == "string" ? y.unlockedAt : (s.push(`spans.${p}.unlockedAt must be a string or null.`), null), T = {
        id: _,
        type: y.type,
        label: typeof y.label == "string" ? y.label : void 0,
        locked: !!y.locked,
        unlockedBy: A,
        unlockedAt: h
      };
      T.type === "password" && (typeof y.passphraseHash == "string" && y.passphraseHash.trim() && (T.passphraseHash = y.passphraseHash.trim().toLowerCase()), typeof y.passphrase == "string" && (T.passphrase = y.passphrase), typeof y.passphraseHint == "string" && (T.passphraseHint = y.passphraseHint), T.maxAttempts = typeof y.maxAttempts == "number" && y.maxAttempts >= 1 ? Math.floor(y.maxAttempts) : 3, T.cooldownMs = typeof y.cooldownMs == "number" && y.cooldownMs >= 500 ? Math.floor(y.cooldownMs) : 5e3), T.type === "corrupted" && (T.corruption = Lg(
        y.corruption,
        `spans.${p}.corruption`,
        s
      )), g[p] = T, S.add(p);
    }
  const v = [];
  return Array.isArray(r.blocks) ? r.blocks.forEach((p, y) => {
    const _ = `blocks[${y}]`;
    if (!La(p)) {
      s.push(`${_} must be an object.`);
      return;
    }
    const A = typeof p.id == "string" && p.id.trim() ? p.id : `blk_${y + 1}`;
    switch (p.type) {
      case "heading": {
        const h = p.level === 1 || p.level === 2 || p.level === 3 ? p.level : 2;
        if (typeof p.text != "string") {
          s.push(`${_}.text must be a string.`);
          return;
        }
        v.push({ id: A, type: "heading", level: h, text: p.text });
        break;
      }
      case "paragraph": {
        const h = $r(
          p.segments,
          `${_}.segments`,
          S,
          s
        );
        v.push({ id: A, type: "paragraph", segments: h });
        break;
      }
      case "kv-grid": {
        if (!Array.isArray(p.entries)) {
          s.push(`${_}.entries must be an array.`);
          return;
        }
        const h = [];
        p.entries.forEach((T, q) => {
          if (!La(T) || typeof T.key != "string") {
            s.push(`${_}.entries[${q}].key must be a string.`);
            return;
          }
          const F = $r(
            T.value,
            `${_}.entries[${q}].value`,
            S,
            s
          );
          h.push({ key: T.key, value: F });
        }), v.push({ id: A, type: "kv-grid", entries: h });
        break;
      }
      case "transcript-line": {
        if (typeof p.timestamp != "string" || typeof p.speaker != "string") {
          s.push(`${_} requires string timestamp and speaker.`);
          return;
        }
        const h = $r(
          p.segments,
          `${_}.segments`,
          S,
          s
        ), T = Array.isArray(p.barHeights) ? p.barHeights.filter((q) => typeof q == "number" && Number.isFinite(q)).map((q) => Math.max(0.1, Math.min(1, q))) : [];
        v.push({
          id: A,
          type: "transcript-line",
          timestamp: p.timestamp,
          speaker: p.speaker,
          segments: h,
          barHeights: T
        });
        break;
      }
      default:
        s.push(`${_}.type "${String(p.type)}" is not supported.`);
    }
  }) : s.push("blocks must be an array."), s.length > 0 ? { ok: !1, errors: s } : {
    ok: !0,
    value: {
      schemaVersion: jn,
      documentType: r.documentType,
      metadata: o,
      blocks: v,
      spans: g
    },
    errors: []
  };
}
const qg = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
function Sa(r, s) {
  return r >>> s | r << 32 - s;
}
function Gg(r) {
  if (typeof TextEncoder < "u")
    return new TextEncoder().encode(r);
  const s = [];
  for (let c = 0; c < r.length; c++) {
    let o = r.charCodeAt(c);
    o < 128 ? s.push(o) : o < 2048 ? s.push(192 | o >> 6, 128 | o & 63) : o < 55296 || o >= 57344 ? s.push(224 | o >> 12, 128 | o >> 6 & 63, 128 | o & 63) : (c++, o = 65536 + ((o & 1023) << 10 | r.charCodeAt(c) & 1023), s.push(
      240 | o >> 18,
      128 | o >> 12 & 63,
      128 | o >> 6 & 63,
      128 | o & 63
    ));
  }
  return new Uint8Array(s);
}
function vh(r) {
  const s = Gg(r), c = s.length * 8, o = Math.ceil((s.length + 9) / 64) * 64, g = new Uint8Array(o);
  g.set(s), g[s.length] = 128;
  const S = new DataView(g.buffer), v = Math.floor(c / 4294967296), p = c >>> 0;
  S.setUint32(o - 8, v, !1), S.setUint32(o - 4, p, !1);
  let y = 1779033703, _ = 3144134277, A = 1013904242, h = 2773480762, T = 1359893119, q = 2600822924, F = 528734635, nt = 1541459225;
  const $ = new Uint32Array(64);
  for (let dt = 0; dt < o; dt += 64) {
    for (let R = 0; R < 16; R++)
      $[R] = S.getUint32(dt + R * 4, !1);
    for (let R = 16; R < 64; R++) {
      const ft = Sa($[R - 15], 7) ^ Sa($[R - 15], 18) ^ $[R - 15] >>> 3, _t = Sa($[R - 2], 17) ^ Sa($[R - 2], 19) ^ $[R - 2] >>> 10;
      $[R] = $[R - 16] + ft + $[R - 7] + _t >>> 0;
    }
    let mt = y, W = _, Z = A, ot = h, ct = T, V = q, J = F, it = nt;
    for (let R = 0; R < 64; R++) {
      const ft = Sa(ct, 6) ^ Sa(ct, 11) ^ Sa(ct, 25), _t = ct & V ^ ~ct & J, Ot = it + ft + _t + qg[R] + $[R] >>> 0, Bt = Sa(mt, 2) ^ Sa(mt, 13) ^ Sa(mt, 22), j = mt & W ^ mt & Z ^ W & Z, D = Bt + j >>> 0;
      it = J, J = V, V = ct, ct = ot + Ot >>> 0, ot = Z, Z = W, W = mt, mt = Ot + D >>> 0;
    }
    y = y + mt >>> 0, _ = _ + W >>> 0, A = A + Z >>> 0, h = h + ot >>> 0, T = T + ct >>> 0, q = q + V >>> 0, F = F + J >>> 0, nt = nt + it >>> 0;
  }
  return [y, _, A, h, T, q, F, nt].map((dt) => dt.toString(16).padStart(8, "0")).join("");
}
function eo(r) {
  return r.trim().replace(/\s+/g, " ").toLowerCase();
}
function co(r) {
  return vh(eo(r));
}
function yh(r, s, c) {
  const o = eo(r);
  return o ? s && s.trim() ? vh(o) === s.trim().toLowerCase() : c && c.trim() ? o === eo(c) : !1 : !1;
}
function gh(r) {
  let s = r >>> 0;
  return () => {
    s = s + 1831565813 >>> 0;
    let c = Math.imul(s ^ s >>> 15, 1 | s);
    return c = c + Math.imul(c ^ c >>> 7, 61 | c) ^ c, ((c ^ c >>> 14) >>> 0) / 4294967296;
  };
}
function Yg(r) {
  let s = 2166136261;
  for (let c = 0; c < r.length; c++)
    s ^= r.charCodeAt(c), s = Math.imul(s, 16777619);
  return s >>> 0;
}
function ql(r, s = 101, c = 24) {
  const o = Math.max(8, Math.min(64, Math.floor(c))), g = (Yg(r) ^ s >>> 0 ^ r.length * 2654435761) >>> 0, S = gh(g || 1), v = [];
  for (let p = 0; p < o; p++) {
    const y = p / Math.max(1, o - 1), _ = Math.sin(y * Math.PI) * 0.55 + 0.45, A = 0.25 + S() * 0.75, h = Math.max(0.15, Math.min(1, Number((A * _).toFixed(3))));
    v.push(h);
  }
  return v;
}
function ah(r) {
  const s = r.trim().split(":").map((c) => Number(c));
  return s.some((c) => !Number.isFinite(c) || c < 0) ? null : s.length === 2 ? s[0] * 60 + s[1] : s.length === 3 ? s[0] * 3600 + s[1] * 60 + s[2] : null;
}
function bh(r, s, c) {
  if (s && c) {
    const g = ah(s), S = ah(c);
    if (g !== null && S !== null && S > g)
      return Math.max(1600, Math.min(8e3, (S - g) * 1e3));
  }
  const o = r.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1800, Math.min(6500, 1100 + o * 240));
}
function Rn(r) {
  return r.map((s) => s.text).join("");
}
function ro(r, s) {
  const c = Math.max(4, Math.min(48, r.trim().length || 8));
  if (s === "redacted")
    return "█".repeat(c);
  if (s === "password")
    return "•".repeat(Math.max(6, Math.min(18, c)));
  const o = "░▒▓█0123456789ABCDEF";
  let g = "";
  for (let S = 0; S < c; S++)
    g += o[(S * 7 + c * 3) % o.length];
  return g;
}
function xh(r, s) {
  return r.type === "paragraph" ? { ...r, segments: s(r.segments) } : r.type === "kv-grid" ? {
    ...r,
    entries: r.entries.map((c) => ({
      ...c,
      value: s(c.value)
    }))
  } : r.type === "transcript-line" ? { ...r, segments: s(r.segments) } : r;
}
function Vg(r, s, c, o = (/* @__PURE__ */ new Date()).toISOString()) {
  const g = r.spans[s];
  return g ? {
    ...r,
    spans: {
      ...r.spans,
      [s]: {
        ...g,
        locked: !1,
        unlockedBy: c,
        unlockedAt: o
      }
    }
  } : r;
}
function lh(r, s) {
  const c = r.spans[s];
  return c ? {
    ...r,
    spans: {
      ...r.spans,
      [s]: {
        ...c,
        locked: !0,
        unlockedBy: null,
        unlockedAt: null
      }
    }
  } : r;
}
function Xg(r, s = (/* @__PURE__ */ new Date()).toISOString()) {
  const c = {};
  for (const [o, g] of Object.entries(r.spans))
    c[o] = g.locked ? { ...g, locked: !1, unlockedBy: "gm", unlockedAt: s } : { ...g };
  return {
    ...r,
    spans: c
  };
}
function Sh(r, s) {
  const c = {}, o = (S) => s ? s.has(S.id) : !S.locked;
  for (const [S, v] of Object.entries(r.spans)) {
    const p = o(v), y = {
      id: v.id,
      type: v.type,
      label: v.label,
      locked: !p,
      unlockedBy: p ? v.unlockedBy : null,
      unlockedAt: p ? v.unlockedAt : null
    };
    v.type === "password" && (y.passphraseHint = v.passphraseHint, y.maxAttempts = v.maxAttempts ?? 3, y.cooldownMs = v.cooldownMs ?? 5e3), v.type === "corrupted" && v.corruption && (y.corruption = { ...v.corruption }), c[S] = y;
  }
  const g = r.blocks.map(
    (S) => xh(
      S,
      (v) => v.map((p) => {
        if (p.kind !== "span") return { ...p };
        const y = c[p.spanId];
        return !y || !y.locked ? { ...p } : {
          kind: "span",
          spanId: p.spanId,
          text: ro(p.text, y.type)
        };
      })
    )
  );
  return {
    ...r,
    metadata: {
      ...r.metadata,
      ...r.metadata.customCssVars ? { customCssVars: { ...r.metadata.customCssVars } } : {}
    },
    blocks: g,
    spans: c
  };
}
function nh(r, s) {
  const c = [], o = (g) => {
    for (const S of g)
      S.kind === "span" && S.spanId === s && c.push(S.text);
  };
  for (const g of r.blocks)
    if (g.type === "paragraph" || g.type === "transcript-line")
      o(g.segments);
    else if (g.type === "kv-grid")
      for (const S of g.entries)
        o(S.value);
  return c.length > 0 ? c.join("") : null;
}
function Qg(r, s, c, o, g = (/* @__PURE__ */ new Date()).toISOString()) {
  const S = r.spans[s];
  if (!S) return r;
  const v = r.blocks.map(
    (p) => xh(
      p,
      (y) => y.map(
        (_) => _.kind === "span" && _.spanId === s ? { ..._, text: c } : _
      )
    )
  );
  return {
    ...r,
    blocks: v,
    spans: {
      ...r.spans,
      [s]: {
        ...S,
        locked: !1,
        unlockedBy: o,
        unlockedAt: g
      }
    }
  };
}
function Eh(r) {
  const s = [];
  for (const c of r) {
    if (!c.text) continue;
    const o = s[s.length - 1];
    c.kind === "text" && o && o.kind === "text" ? o.text += c.text : s.push({ ...c });
  }
  return s.length > 0 ? s : [{ kind: "text", text: "" }];
}
function Zg(r, s, c, o) {
  const g = Rn(r), S = Math.max(0, Math.min(g.length, Math.min(s, c))), v = Math.max(0, Math.min(g.length, Math.max(s, c)));
  if (S === v) return [...r];
  const p = [];
  let y = 0, _ = "", A = !1;
  for (const h of r) {
    const T = y, q = y + h.text.length;
    if (y = q, q <= S) {
      p.push({ ...h });
      continue;
    }
    if (T >= v) {
      !A && _ && (p.push({ kind: "span", spanId: o, text: _ }), A = !0), p.push({ ...h });
      continue;
    }
    const F = Math.max(0, S - T), nt = Math.min(h.text.length, v - T);
    F > 0 && p.push(
      h.kind === "span" ? { kind: "span", spanId: h.spanId, text: h.text.slice(0, F) } : { kind: "text", text: h.text.slice(0, F) }
    ), _ += h.text.slice(F, nt), q >= v && !A && (p.push({ kind: "span", spanId: o, text: _ }), A = !0), nt < h.text.length && p.push(
      h.kind === "span" ? { kind: "span", spanId: h.spanId, text: h.text.slice(nt) } : { kind: "text", text: h.text.slice(nt) }
    );
  }
  return !A && _ && p.push({ kind: "span", spanId: o, text: _ }), Eh(p);
}
function ih(r, s) {
  return Eh(
    r.map(
      (c) => c.kind === "span" && c.spanId === s ? { kind: "text", text: c.text } : { ...c }
    )
  );
}
function Kg(r = "dossier", s = "evidence") {
  const c = `cf_${Date.now().toString(36)}`, o = (/* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace("T", " ") + " UTC", g = r === "audio-transcript" ? [
    {
      id: "blk_h1",
      type: "heading",
      level: 2,
      text: "INTERCEPTED AUDIO TRANSCRIPT"
    },
    {
      id: "blk_t1",
      type: "transcript-line",
      timestamp: "00:00",
      speaker: "OPERATOR-01",
      segments: [
        { kind: "text", text: "Signal locked. Begin recording on encrypted channel." }
      ],
      barHeights: ql(
        "Signal locked. Begin recording on encrypted channel.",
        101
      )
    }
  ] : [
    {
      id: "blk_kv1",
      type: "kv-grid",
      entries: [
        { key: "SUBJECT", value: [{ kind: "text", text: "Unassigned Asset" }] },
        { key: "STATUS", value: [{ kind: "text", text: "ACTIVE INVESTIGATION" }] }
      ]
    },
    {
      id: "blk_p1",
      type: "paragraph",
      segments: [
        {
          kind: "text",
          text: "Highlight any text in this paragraph to redact, password-lock, or corrupt a memory sector."
        }
      ]
    }
  ];
  return {
    schemaVersion: jn,
    documentType: r,
    metadata: {
      id: c,
      title: r === "audio-transcript" ? "Untitled Audio Intercept" : r === "incident-log" ? "Untitled Incident Log" : "Untitled Case Dossier",
      classificationLevel: "EYES ONLY",
      theme: s,
      author: "Archivist",
      timestamp: o,
      caseId: `CASE-${Math.floor(100 + Math.random() * 900)}`
    },
    blocks: g,
    spans: {}
  };
}
const Jg = /* @__PURE__ */ new Set([
  "cyber-crt",
  "netlog",
  "cctv",
  "holoboard",
  "datashard",
  "laptop",
  "phone",
  "medical"
]), Ig = /* @__PURE__ */ new Set([
  "espionage-microfiche",
  "blueprint",
  "memo",
  "pass",
  "polaroid"
]);
class oo {
  constructor() {
    gt(this, "ctx", null);
    gt(this, "_muted", !1);
  }
  get muted() {
    return this._muted;
  }
  set muted(s) {
    this._muted = !!s;
  }
  toggleMute() {
    return this._muted = !this._muted, this._muted;
  }
  ensureContext() {
    if (this._muted || typeof window > "u") return null;
    if (!this.ctx) {
      const s = window.AudioContext ?? window.webkitAudioContext;
      if (!s) return null;
      try {
        this.ctx = new s();
      } catch {
        return null;
      }
    }
    return this.ctx.state === "suspended" && this.ctx.resume().catch(() => {
    }), this.ctx;
  }
  /** Soft triangle blip for hover/selection clicks. */
  tick() {
    const s = this.ensureContext();
    if (!s) return;
    const c = s.currentTime, o = s.createOscillator(), g = s.createGain();
    o.type = "triangle", o.frequency.setValueAtTime(520, c), o.frequency.exponentialRampToValueAtTime(640, c + 0.045), g.gain.setValueAtTime(0.06, c), g.gain.exponentialRampToValueAtTime(1e-3, c + 0.055), o.connect(g), g.connect(s.destination), o.start(c), o.stop(c + 0.06);
  }
  /** Rising-pitch sine notes on Buffer Sync match: A4 -> C#5 -> E5 -> A5. */
  match(s) {
    const c = this.ensureContext();
    if (!c) return;
    const o = [440, 554.37, 659.25, 880], g = o[Math.max(0, Math.min(o.length - 1, s))], S = c.currentTime, v = c.createOscillator(), p = c.createGain();
    v.type = "sine", v.frequency.setValueAtTime(g, S), p.gain.setValueAtTime(0.09, S), p.gain.exponentialRampToValueAtTime(1e-3, S + 0.16), v.connect(p), p.connect(c.destination), v.start(S), v.stop(S + 0.17);
  }
  /** Low discordant sawtooth buzz on wrong click or access denied. */
  error() {
    const s = this.ensureContext();
    if (!s) return;
    const c = s.currentTime, o = s.createOscillator(), g = s.createOscillator(), S = s.createGain();
    o.type = "sawtooth", g.type = "sawtooth", o.frequency.setValueAtTime(118, c), g.frequency.setValueAtTime(125, c), S.gain.setValueAtTime(0.08, c), S.gain.exponentialRampToValueAtTime(1e-3, c + 0.22), o.connect(S), g.connect(S), S.connect(s.destination), o.start(c), g.start(c), o.stop(c + 0.23), g.stop(c + 0.23);
  }
  /** Ascending triangle arpeggio chord on sector decrypt / unlock. */
  unlocked() {
    const s = this.ensureContext();
    if (!s) return;
    const c = s.currentTime;
    [440, 554.37, 659.25, 880].forEach((g, S) => {
      const v = c + S * 0.055, p = s.createOscillator(), y = s.createGain();
      p.type = "triangle", p.frequency.setValueAtTime(g, v), y.gain.setValueAtTime(0.08, v), y.gain.exponentialRampToValueAtTime(1e-3, v + 0.28), p.connect(y), y.connect(s.destination), p.start(v), p.stop(v + 0.3);
    });
  }
  /** Theme-matched declassify peel-away sound effect. */
  declassify(s = "evidence") {
    const c = this.ensureContext();
    if (!c) return;
    const o = c.currentTime, g = kn(s);
    if (Jg.has(g)) {
      const h = c.createOscillator(), T = c.createGain();
      h.type = "square", h.frequency.setValueAtTime(660, o), h.frequency.setValueAtTime(990, o + 0.05), h.frequency.setValueAtTime(1320, o + 0.1), T.gain.setValueAtTime(0.05, o), T.gain.exponentialRampToValueAtTime(1e-3, o + 0.2), h.connect(T), T.connect(c.destination), h.start(o), h.stop(o + 0.21);
      return;
    }
    if (Ig.has(g)) {
      const h = c.createOscillator(), T = c.createGain();
      h.type = "triangle", h.frequency.setValueAtTime(840, o), h.frequency.exponentialRampToValueAtTime(210, o + 0.07), T.gain.setValueAtTime(0.09, o), T.gain.exponentialRampToValueAtTime(1e-3, o + 0.08), h.connect(T), T.connect(c.destination), h.start(o), h.stop(o + 0.09);
      return;
    }
    const S = Math.floor(c.sampleRate * 0.16), v = c.createBuffer(1, S, c.sampleRate), p = v.getChannelData(0);
    for (let h = 0; h < S; h++) {
      const T = Math.exp(-h / (S * 0.35));
      p[h] = (Math.random() * 2 - 1) * T;
    }
    const y = c.createBufferSource();
    y.buffer = v;
    const _ = c.createBiquadFilter();
    _.type = "bandpass", _.frequency.setValueAtTime(1400, o), _.Q.setValueAtTime(1.2, o);
    const A = c.createGain();
    A.gain.setValueAtTime(0.14, o), A.gain.exponentialRampToValueAtTime(1e-3, o + 0.16), y.connect(_), _.connect(A), A.connect(c.destination), y.start(o);
  }
}
const Fr = [
  "1C",
  "55",
  "BD",
  "E9",
  "7A",
  "FF",
  "3E",
  "94",
  "A1",
  "0F",
  "C8",
  "42",
  "D3",
  "6B",
  "8E",
  "27"
];
function ao(r, s = 0) {
  const o = (r.seed | 0) + s * 7919 >>> 0, g = gh(o || 1), S = () => Fr[Math.floor(g() * Fr.length)], v = [], p = /* @__PURE__ */ new Set(), y = Math.floor(g() * 4);
  if (r.mode === "row-col") {
    let T = y, q = Math.floor(g() * 4);
    const F = T * 4 + q;
    v.push(F), p.add(F);
    for (let nt = 1; nt < r.sequenceLength; nt++) {
      const $ = nt % 2 === 1, dt = [];
      if ($)
        for (let W = 0; W < 4; W++) {
          const Z = W * 4 + q;
          p.has(Z) || dt.push(Z);
        }
      else
        for (let W = 0; W < 4; W++) {
          const Z = T * 4 + W;
          p.has(Z) || dt.push(Z);
        }
      const mt = dt[Math.floor(g() * dt.length)];
      v.push(mt), p.add(mt), T = Math.floor(mt / 4), q = mt % 4;
    }
  } else
    for (; v.length < r.sequenceLength; ) {
      const T = Math.floor(g() * 16);
      p.has(T) || (p.add(T), v.push(T));
    }
  const _ = [...Fr];
  for (let T = _.length - 1; T > 0; T--) {
    const q = Math.floor(g() * (T + 1));
    [_[T], _[q]] = [_[q], _[T]];
  }
  const A = _.slice(0, r.sequenceLength), h = Array.from({ length: 16 }, () => S());
  return v.forEach((T, q) => {
    h[T] = A[q];
  }), {
    gridSize: 4,
    cells: h,
    targetSequence: A,
    solutionPath: v,
    startRow: y,
    effectiveSeed: o
  };
}
function $g(r, s, c) {
  if (c.length !== r.sequenceLength) return !1;
  const o = ao(r, s), g = /* @__PURE__ */ new Set();
  let S = "row", v = o.startRow;
  for (let p = 0; p < c.length; p++) {
    const y = c[p];
    if (!Number.isInteger(y) || y < 0 || y >= 16 || g.has(y)) return !1;
    const _ = Math.floor(y / 4), A = y % 4;
    if (r.mode === "row-col") {
      if (S === "row" && _ !== v || S === "col" && A !== v) return !1;
      S = S === "row" ? "col" : "row", v = S === "col" ? A : _;
    }
    if (o.cells[y] !== o.targetSequence[p])
      return !1;
    g.add(y);
  }
  return !0;
}
class Th {
  constructor(s) {
    gt(this, "config");
    gt(this, "audio");
    gt(this, "options");
    gt(this, "rootEl", null);
    gt(this, "containerEl", null);
    gt(this, "puzzle");
    gt(this, "attemptIndex", 0);
    gt(this, "matchedIndices", []);
    gt(this, "strikes", 0);
    gt(this, "activeAxis", "row");
    gt(this, "activeLine", 0);
    gt(this, "cooldownTimer", null);
    gt(this, "cooldownRemainingMs", 0);
    gt(this, "completed", !1);
    gt(this, "destroyed", !1);
    this.options = s, this.config = {
      ...s.config,
      gridSize: 4,
      maxStrikes: Math.max(1, s.config.maxStrikes || 3),
      cooldownMs: Math.max(500, s.config.cooldownMs || 5e3)
    }, this.audio = s.audio ?? new oo(), this.puzzle = ao(this.config, 0), this.activeAxis = "row", this.activeLine = this.puzzle.startRow;
  }
  mount(s) {
    this.containerEl = s, this.containerEl.innerHTML = "";
    const c = document.createElement("div");
    return c.className = "cs-bsync", c.setAttribute("role", "dialog"), c.setAttribute("aria-label", this.options.title ?? "Buffer Sync Decryption"), this.rootEl = c, this.containerEl.appendChild(c), this.render(), c;
  }
  setMuted(s) {
    this.audio.muted = s, this.render();
  }
  /**
   * Called when GM clicks Declassify while this widget is open.
   * Auto-completes all slots and fires `onComplete({ ..., forced: true })`.
   */
  forceComplete() {
    var s, c;
    this.completed || this.destroyed || (this.clearCooldown(), this.matchedIndices = [...this.puzzle.solutionPath], this.completed = !0, this.audio.unlocked(), this.render(), (c = (s = this.options).onComplete) == null || c.call(s, {
      attemptIndex: this.attemptIndex,
      pickedIndices: [...this.matchedIndices],
      forced: !0
    }));
  }
  destroy() {
    this.destroyed = !0, this.clearCooldown(), this.rootEl && this.rootEl.parentElement && this.rootEl.parentElement.removeChild(this.rootEl), this.rootEl = null, this.containerEl = null;
  }
  clearCooldown() {
    this.cooldownTimer !== null && (clearInterval(this.cooldownTimer), this.cooldownTimer = null), this.cooldownRemainingMs = 0;
  }
  triggerShake() {
    this.rootEl && (this.rootEl.classList.remove("cs-shake"), this.rootEl.offsetWidth, this.rootEl.classList.add("cs-shake"));
  }
  isCellSelectable(s) {
    if (this.completed || this.cooldownRemainingMs > 0 || this.matchedIndices.includes(s)) return !1;
    if (this.config.mode === "free") return !0;
    const c = Math.floor(s / 4), o = s % 4;
    return this.activeAxis === "row" ? c === this.activeLine : o === this.activeLine;
  }
  handleCellClick(s) {
    var S, v, p, y;
    if (this.completed || this.cooldownRemainingMs > 0 || this.matchedIndices.includes(s)) return;
    const c = this.matchedIndices.length, o = this.puzzle.targetSequence[c];
    if (this.isCellSelectable(s) && this.puzzle.cells[s] === o) {
      if (this.matchedIndices.push(s), this.audio.match(c), this.config.mode === "row-col") {
        const _ = Math.floor(s / 4), A = s % 4;
        this.activeAxis = this.activeAxis === "row" ? "col" : "row", this.activeLine = this.activeAxis === "col" ? A : _;
      }
      if (this.matchedIndices.length >= this.puzzle.targetSequence.length) {
        this.completed = !0, this.audio.unlocked(), this.render(), (v = (S = this.options).onComplete) == null || v.call(S, {
          attemptIndex: this.attemptIndex,
          pickedIndices: [...this.matchedIndices],
          forced: !1
        });
        return;
      }
      this.render();
      return;
    }
    this.strikes += 1, this.audio.error(), (y = (p = this.options).onStrike) == null || y.call(p, this.strikes, this.config.maxStrikes), this.strikes >= this.config.maxStrikes ? this.startCooldown() : (this.render(), this.triggerShake());
  }
  startCooldown() {
    var c, o;
    this.clearCooldown(), this.matchedIndices = [], this.cooldownRemainingMs = this.config.cooldownMs, (o = (c = this.options).onCooldownStart) == null || o.call(c, this.config.cooldownMs), this.render(), this.triggerShake();
    const s = Date.now();
    this.cooldownTimer = setInterval(() => {
      if (this.destroyed) {
        this.clearCooldown();
        return;
      }
      const g = Date.now() - s, S = Math.max(0, this.config.cooldownMs - g);
      this.cooldownRemainingMs = S, S <= 0 && (this.clearCooldown(), this.strikes = 0, this.attemptIndex += 1, this.puzzle = ao(this.config, this.attemptIndex), this.activeAxis = "row", this.activeLine = this.puzzle.startRow, this.audio.tick()), this.render();
    }, 100);
  }
  render() {
    if (!this.rootEl) return;
    const s = this.rootEl, c = this.matchedIndices.length, o = this.puzzle.targetSequence.length, g = o > 0 ? c / o : 0, S = Math.max(0, 1 - g);
    s.style.setProperty("--cs-glitch", S.toFixed(2)), s.classList.toggle("is-complete", this.completed), s.classList.toggle("is-cooldown", this.cooldownRemainingMs > 0), s.innerHTML = "";
    const v = document.createElement("div");
    v.className = "cs-bsync-header";
    const p = document.createElement("div");
    p.className = "cs-bsync-title-wrap";
    const y = document.createElement("span");
    y.className = "cs-bsync-title", y.textContent = this.options.title ?? "BUFFER SYNC";
    const _ = document.createElement("span");
    _.className = "cs-bsync-mode", _.textContent = this.config.mode === "row-col" ? "ROW/COL" : "FREE", p.append(y, _);
    const A = document.createElement("div");
    A.className = "cs-bsync-actions";
    const h = document.createElement("button");
    if (h.type = "button", h.className = "cs-bsync-icon-btn", h.title = this.audio.muted ? "Unmute synth audio" : "Mute synth audio", h.setAttribute("aria-label", h.title), h.textContent = this.audio.muted ? "🔇" : "🔊", h.addEventListener("click", (J) => {
      J.stopPropagation(), this.audio.toggleMute(), this.render();
    }), A.appendChild(h), this.options.onClose) {
      const J = document.createElement("button");
      J.type = "button", J.className = "cs-bsync-icon-btn", J.title = "Close", J.setAttribute("aria-label", "Close"), J.textContent = "×", J.addEventListener("click", (it) => {
        var R, ft;
        it.stopPropagation(), (ft = (R = this.options).onClose) == null || ft.call(R);
      }), A.appendChild(J);
    }
    v.append(p, A), s.appendChild(v);
    const T = document.createElement("div");
    T.className = "cs-bsync-status";
    const q = document.createElement("div");
    q.className = "cs-bsync-sequence", this.puzzle.targetSequence.forEach((J, it) => {
      const R = document.createElement("span");
      R.className = "cs-bsync-slot", it < c && R.classList.add("is-matched"), it === c && !this.completed && this.cooldownRemainingMs === 0 && R.classList.add("is-next"), R.textContent = J, q.appendChild(R);
    });
    const F = "http://www.w3.org/2000/svg", nt = document.createElementNS(F, "svg");
    nt.setAttribute("class", "cs-bsync-ring"), nt.setAttribute("viewBox", "0 0 36 36"), nt.setAttribute("aria-hidden", "true");
    const $ = 14, dt = 2 * Math.PI * $, mt = dt * (1 - g), W = document.createElementNS(F, "circle");
    W.setAttribute("class", "cs-bsync-ring-track"), W.setAttribute("cx", "18"), W.setAttribute("cy", "18"), W.setAttribute("r", String($));
    const Z = document.createElementNS(F, "circle");
    Z.setAttribute("class", "cs-bsync-ring-fill"), Z.setAttribute("cx", "18"), Z.setAttribute("cy", "18"), Z.setAttribute("r", String($)), Z.setAttribute("stroke-dasharray", dt.toFixed(2)), Z.setAttribute("stroke-dashoffset", mt.toFixed(2));
    const ot = document.createElementNS(F, "text");
    ot.setAttribute("class", "cs-bsync-ring-text"), ot.setAttribute("x", "18"), ot.setAttribute("y", "21"), ot.setAttribute("text-anchor", "middle"), ot.textContent = `${c}/${o}`, nt.append(W, Z, ot), T.append(q, nt), s.appendChild(T);
    const ct = document.createElement("div");
    ct.className = "cs-bsync-grid", this.puzzle.cells.forEach((J, it) => {
      const R = document.createElement("button");
      R.type = "button", R.className = "cs-bsync-cell", R.dataset.index = String(it), R.textContent = J;
      const ft = Math.floor(it / 4), _t = it % 4, Ot = this.matchedIndices.includes(it), Bt = this.config.mode === "row-col" && !this.completed && this.cooldownRemainingMs === 0 && (this.activeAxis === "row" ? ft === this.activeLine : _t === this.activeLine);
      Ot && R.classList.add("is-matched"), Bt && !Ot && R.classList.add("is-axis"), (this.cooldownRemainingMs > 0 || this.completed) && (R.disabled = !0), R.addEventListener("click", (j) => {
        j.stopPropagation(), this.handleCellClick(it);
      }), ct.appendChild(R);
    }), s.appendChild(ct);
    const V = document.createElement("div");
    if (V.className = "cs-bsync-footer", this.completed)
      V.classList.add("is-success"), V.textContent = "SECTOR DECRYPTED";
    else if (this.cooldownRemainingMs > 0) {
      V.classList.add("is-error");
      const J = (this.cooldownRemainingMs / 1e3).toFixed(1);
      V.textContent = `BUFFER FLUSHED — RE-SEED IN ${J}s`;
    } else {
      const J = Math.max(
        0,
        Math.round((this.config.maxStrikes - this.strikes) / this.config.maxStrikes * 100)
      ), it = document.createElement("span");
      it.textContent = `INTEGRITY ${J}%`;
      const R = document.createElement("span");
      R.className = "cs-bsync-pips";
      for (let ft = 0; ft < this.config.maxStrikes; ft++) {
        const _t = document.createElement("span");
        _t.className = ft < this.strikes ? "cs-bsync-pip is-lost" : "cs-bsync-pip", R.appendChild(_t);
      }
      V.append(it, R);
    }
    s.appendChild(V);
  }
}
const Fg = {
  schemaVersion: jn,
  documentType: "dossier",
  metadata: {
    id: "sample-glass-harbor",
    title: "OPERATION GLASS HARBOR — ASSET DEBRIEF #047",
    classificationLevel: "EYES ONLY",
    theme: "evidence",
    author: "Director M. Vance, Bureau IX",
    timestamp: "1974-11-18 03:40 UTC",
    caseId: "BIX-74-047"
  },
  spans: {
    sp_handler: {
      id: "sp_handler",
      type: "redacted",
      label: "Investigation DC 14 or GM Declassify",
      locked: !0,
      unlockedBy: null,
      unlockedAt: null
    },
    sp_codename: {
      id: "sp_codename",
      type: "password",
      label: "Cipher Keyword",
      locked: !0,
      unlockedBy: null,
      unlockedAt: null,
      passphraseHash: co("nightingale"),
      passphrase: "nightingale",
      passphraseHint: "Songbird of the Eastern Sector",
      maxAttempts: 3,
      cooldownMs: 5e3
    },
    sp_drop: {
      id: "sp_drop",
      type: "corrupted",
      label: "Damaged Microfilm Sector",
      locked: !0,
      unlockedBy: null,
      unlockedAt: null,
      corruption: {
        mode: "free",
        sequenceLength: 3,
        gridSize: 4,
        maxStrikes: 3,
        cooldownMs: 5e3,
        seed: 4074
      }
    }
  },
  blocks: [
    {
      id: "blk_kv_1",
      type: "kv-grid",
      entries: [
        { key: "OPERATION", value: [{ kind: "text", text: "GLASS HARBOR" }] },
        {
          key: "HANDLER",
          value: [
            { kind: "span", spanId: "sp_handler", text: "Deputy Envoy Elena Rostova" }
          ]
        },
        { key: "STATION", value: [{ kind: "text", text: "Vienna Safehouse 4B" }] },
        { key: "CLEARANCE", value: [{ kind: "text", text: "LEVEL IV — BURN AFTER READING" }] }
      ]
    },
    {
      id: "blk_h_1",
      type: "heading",
      level: 2,
      text: "1. FIELD SUMMARY"
    },
    {
      id: "blk_p_1",
      type: "paragraph",
      segments: [
        {
          kind: "text",
          text: "At 02:15 local time, courier asset "
        },
        {
          kind: "span",
          spanId: "sp_codename",
          text: "AGENT NIGHTINGALE (Dr. Viktor Halvorsen)"
        },
        {
          kind: "text",
          text: " delivered the diplomatic pouch recovered from the Danube rail siding. Wax seals appeared intact, though UV inspection revealed secondary tampering along the spine."
        }
      ]
    },
    {
      id: "blk_h_2",
      type: "heading",
      level: 2,
      text: "2. DEAD-DROP COORDINATES (MICROFILM RECOVERY)"
    },
    {
      id: "blk_p_2",
      type: "paragraph",
      segments: [
        {
          kind: "text",
          text: "Thermal exposure degraded the lower film strip. Partial optical reconstruction indicates the next extraction window is scheduled for "
        },
        {
          kind: "span",
          spanId: "sp_drop",
          text: "Pier 9, Warehouse C, Locker 114 at 23:00 sharp"
        },
        {
          kind: "text",
          text: ". Do not dispatch local police; notify Bureau IX directly."
        }
      ]
    }
  ]
}, uh = "Daemon handshakes dropping across Node 7B. Someone is piggybacking the maintenance tunnel.", sh = "Confirmed — trace vector resolves to Ghost-Proxy 0xFA9C inside the Arcology sub-basement.", ch = "Cut the trunk before they dump the vault keys! Override passphrase is ", rh = "ZERODAY-OMEGA-9", oh = "Too late. Black-ICE countermeasure engaged. Sector 4 memory buffer is fracturing...", Wg = {
  schemaVersion: jn,
  documentType: "incident-log",
  metadata: {
    id: "sample-subnet9-breach",
    title: "BLACK-ICE BREACH INCIDENT // SUBNET-9",
    classificationLevel: "BLACK-SITE",
    theme: "cyber-crt",
    author: "NETSEC-AUTO // DAEMON v4.9",
    timestamp: "2089-07-04 22:19:08 UTC",
    caseId: "INC-89-SUB9"
  },
  spans: {
    sp_intruder: {
      id: "sp_intruder",
      type: "corrupted",
      label: "ICE-Corrupted Trace Signature (Row/Col Buffer Sync)",
      locked: !0,
      unlockedBy: null,
      unlockedAt: null,
      corruption: {
        mode: "row-col",
        sequenceLength: 4,
        gridSize: 4,
        maxStrikes: 3,
        cooldownMs: 5e3,
        seed: 9089
      }
    },
    sp_override: {
      id: "sp_override",
      type: "password",
      label: "Encrypted Voice Packet",
      locked: !0,
      unlockedBy: null,
      unlockedAt: null,
      passphraseHash: co("zeroday"),
      passphrase: "zeroday",
      passphraseHint: "Unpatched vulnerability class (one word)",
      maxAttempts: 3,
      cooldownMs: 5e3
    },
    sp_casualty: {
      id: "sp_casualty",
      type: "redacted",
      label: "Corporate Cover-Up (GM Declassify)",
      locked: !0,
      unlockedBy: null,
      unlockedAt: null
    }
  },
  blocks: [
    {
      id: "blk_nr_kv",
      type: "kv-grid",
      entries: [
        { key: "SUBNET", value: [{ kind: "text", text: "SUBNET-9 // HELIOS ARCOLOGY" }] },
        {
          key: "INTRUDER ID",
          value: [{ kind: "span", spanId: "sp_intruder", text: 'DECKER "KESTREL" [RIG #884-K]' }]
        },
        { key: "ICE RESPONSE", value: [{ kind: "text", text: "LETHAL BIO-FEEDBACK SPIKE" }] },
        {
          key: "INTERNAL NOTE",
          value: [
            {
              kind: "span",
              spanId: "sp_casualty",
              text: "Exec Board ordered all neural-burn logs purged before audit."
            }
          ]
        }
      ]
    },
    {
      id: "blk_nr_h1",
      type: "heading",
      level: 2,
      text: "INTERCEPTED COMMS TRANSCRIPT (CH-09)"
    },
    {
      id: "blk_nr_t1",
      type: "transcript-line",
      timestamp: "00:00",
      speaker: "SYS-WATCH",
      segments: [{ kind: "text", text: uh }],
      barHeights: ql(uh, 901)
    },
    {
      id: "blk_nr_t2",
      type: "transcript-line",
      timestamp: "00:04",
      speaker: "NETSEC-LEAD",
      segments: [{ kind: "text", text: sh }],
      barHeights: ql(sh, 902)
    },
    {
      id: "blk_nr_t3",
      type: "transcript-line",
      timestamp: "00:09",
      speaker: "NETSEC-LEAD",
      segments: [
        { kind: "text", text: ch },
        { kind: "span", spanId: "sp_override", text: rh }
      ],
      barHeights: ql(ch + rh, 903)
    },
    {
      id: "blk_nr_t4",
      type: "transcript-line",
      timestamp: "00:14",
      speaker: "SYS-WATCH",
      segments: [{ kind: "text", text: oh }],
      barHeights: ql(oh, 904)
    }
  ]
}, lo = Object.freeze([
  Fg,
  Wg
]), Pg = ({
  config: r,
  audio: s,
  title: c,
  forceSignal: o,
  onComplete: g,
  onClose: S
}) => {
  const v = Q.useRef(null), p = Q.useRef(null), y = Q.useRef(g), _ = Q.useRef(S);
  return y.current = g, _.current = S, Q.useEffect(() => {
    const A = v.current;
    if (!A) return;
    const h = new Th({
      config: r,
      audio: s,
      title: c,
      onComplete: (T) => y.current(T),
      onClose: () => _.current()
    });
    return p.current = h, h.mount(A), () => {
      h.destroy(), p.current = null;
    };
  }, [
    r.mode,
    r.sequenceLength,
    r.gridSize,
    r.maxStrikes,
    r.cooldownMs,
    r.seed,
    s,
    c
  ]), Q.useEffect(() => {
    var A;
    o > 0 && ((A = p.current) == null || A.forceComplete());
  }, [o]), /* @__PURE__ */ d.jsx("div", { ref: v, className: "studio-popover-overlay" });
}, t1 = ({
  doc: r,
  onChange: s,
  onPickFile: c,
  hideThemeSelect: o = !1
}) => {
  const [g, S] = Q.useState({}), [v, p] = Q.useState(null), [y, _] = Q.useState(""), [A, h] = Q.useState(""), [T, q] = Q.useState(""), [F, nt] = Q.useState("row-col"), [$, dt] = Q.useState(3), [mt, W] = Q.useState(5e3), [Z, ot] = Q.useState(4096);
  Q.useEffect(() => {
    if (!v) return;
    const j = (D) => {
      D.key === "Escape" && (D.stopPropagation(), p(null));
    };
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, [v]);
  const ct = (j, D) => {
    s({
      ...r,
      metadata: { ...r.metadata, [j]: D }
    });
  }, V = (j, D) => {
    s({
      ...r,
      blocks: r.blocks.map((B) => B.id === j ? D(B) : B)
    });
  }, J = (j) => {
    s({
      ...r,
      blocks: r.blocks.filter((D) => D.id !== j)
    });
  }, it = (j) => {
    const D = `blk_${Date.now().toString(36)}_${Math.floor(Math.random() * 99)}`;
    let B;
    if (j === "heading")
      B = { id: D, type: "heading", level: 2, text: "NEW SECTION" };
    else if (j === "kv-grid")
      B = {
        id: D,
        type: "kv-grid",
        entries: [
          { key: "FIELD", value: [{ kind: "text", text: "Value" }] }
        ]
      };
    else if (j === "transcript-line") {
      const L = "New intercepted transmission line.";
      B = {
        id: D,
        type: "transcript-line",
        timestamp: "00:20",
        speaker: "SPEAKER",
        segments: [{ kind: "text", text: L }],
        barHeights: ql(L, Math.floor(Math.random() * 9999))
      };
    } else
      B = {
        id: D,
        type: "paragraph",
        segments: [{ kind: "text", text: "New investigative paragraph." }]
      };
    s({ ...r, blocks: [...r.blocks, B] });
  }, R = (j, D) => {
    const B = D.selectionStart ?? 0, L = D.selectionEnd ?? 0, I = D.value.slice(B, L);
    S((ht) => ({ ...ht, [j]: { start: B, end: L, text: I } }));
  }, ft = (j, D, B) => {
    const L = g[j], I = L && L.end > L.start ? L.start : 0, ht = L && L.end > L.start ? L.end : D.length, Jt = D.slice(I, ht);
    Jt.trim() && (p({ blockId: j, start: I, end: ht, selectedText: Jt, lockType: B }), _(
      B === "redacted" ? "Investigation DC 14" : B === "password" ? "Encrypted Keyword" : "Corrupted Memory Sector"
    ), h("override"), q(""), ot(Math.floor(1e3 + Math.random() * 8999)));
  }, _t = (j) => {
    if (j.preventDefault(), !v) return;
    const D = `sp_${Date.now().toString(36).slice(-4)}_${Object.keys(r.spans).length + 1}`, B = {
      id: D,
      type: v.lockType,
      label: y.trim() || void 0,
      locked: !0,
      unlockedBy: null,
      unlockedAt: null
    };
    if (v.lockType === "password") {
      const I = A.trim() || "override";
      B.passphrase = I, B.passphraseHash = co(I), B.passphraseHint = T.trim() || void 0, B.maxAttempts = 3, B.cooldownMs = mt;
    } else v.lockType === "corrupted" && (B.corruption = {
      mode: F,
      sequenceLength: $,
      gridSize: 4,
      maxStrikes: 3,
      cooldownMs: mt,
      seed: Z
    });
    const L = r.blocks.map((I) => I.id !== v.blockId ? I : I.type === "paragraph" || I.type === "transcript-line" ? {
      ...I,
      segments: Zg(
        I.segments,
        v.start,
        v.end,
        D
      )
    } : I);
    s({
      ...r,
      blocks: L,
      spans: { ...r.spans, [D]: B }
    }), p(null);
  }, Ot = (j) => {
    const D = { ...r.spans };
    delete D[j];
    const B = r.blocks.map((L) => L.type === "paragraph" || L.type === "transcript-line" ? {
      ...L,
      segments: ih(L.segments, j)
    } : L.type === "kv-grid" ? {
      ...L,
      entries: L.entries.map((I) => ({
        ...I,
        value: ih(I.value, j)
      }))
    } : L);
    s({ ...r, blocks: B, spans: D });
  }, Bt = (j) => {
    const D = j.filter((B) => B.kind === "span");
    return D.length === 0 ? null : /* @__PURE__ */ d.jsx("div", { style: { marginTop: 6 }, children: D.map((B, L) => {
      if (B.kind !== "span") return null;
      const I = r.spans[B.spanId];
      return /* @__PURE__ */ d.jsxs("span", { className: "studio-span-pill", children: [
        /* @__PURE__ */ d.jsx("strong", { children: (I == null ? void 0 : I.type) ?? "span" }),
        ": “",
        B.text.slice(0, 26),
        B.text.length > 26 ? "…" : "",
        "”",
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--sm studio-btn--icon studio-btn--danger",
            onClick: () => Ot(B.spanId),
            title: "Unwrap span back to plain text",
            "aria-label": `Unwrap ${(I == null ? void 0 : I.type) ?? "span"} lock`,
            children: /* @__PURE__ */ d.jsx(Dn, { size: 12 })
          }
        )
      ] }, `${B.spanId}-${L}`);
    }) });
  };
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs("div", { className: "studio-card", children: [
      /* @__PURE__ */ d.jsx("div", { className: "studio-card-title", children: /* @__PURE__ */ d.jsx("span", { children: o ? "DOCUMENT METADATA" : "DOCUMENT METADATA & THEME" }) }),
      /* @__PURE__ */ d.jsxs("div", { className: "studio-form-grid", children: [
        /* @__PURE__ */ d.jsxs("label", { className: "studio-field", style: { gridColumn: "span 2" }, children: [
          "Title",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              className: "studio-input",
              value: r.metadata.title,
              onChange: (j) => ct("title", j.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
          "Document Type",
          /* @__PURE__ */ d.jsxs(
            "select",
            {
              className: "studio-select",
              value: r.documentType,
              onChange: (j) => s({ ...r, documentType: j.target.value }),
              children: [
                /* @__PURE__ */ d.jsx("option", { value: "dossier", children: "Dossier" }),
                /* @__PURE__ */ d.jsx("option", { value: "audio-transcript", children: "Audio Transcript" }),
                /* @__PURE__ */ d.jsx("option", { value: "incident-log", children: "Incident Log" })
              ]
            }
          )
        ] }),
        !o && /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
          "Theme Preset",
          /* @__PURE__ */ d.jsxs(
            "select",
            {
              className: "studio-select",
              value: r.metadata.theme,
              onChange: (j) => ct("theme", j.target.value),
              children: [
                /* @__PURE__ */ d.jsx("optgroup", { label: "Fantasy & Dark Occult", children: cs.filter((j) => j.category === "fantasy").map((j) => /* @__PURE__ */ d.jsx("option", { value: j.id, children: j.label }, j.id)) }),
                /* @__PURE__ */ d.jsx("optgroup", { label: "Sci-Fi & Cyberpunk", children: cs.filter((j) => j.category === "scifi").map((j) => /* @__PURE__ */ d.jsx("option", { value: j.id, children: j.label }, j.id)) }),
                /* @__PURE__ */ d.jsx("optgroup", { label: "Universal & Analog", children: cs.filter((j) => j.category === "universal").map((j) => /* @__PURE__ */ d.jsx("option", { value: j.id, children: j.label }, j.id)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
          "Classification",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              className: "studio-input",
              value: r.metadata.classificationLevel,
              onChange: (j) => ct("classificationLevel", j.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
          "Case ID",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              className: "studio-input",
              value: r.metadata.caseId,
              onChange: (j) => ct("caseId", j.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
          "Author",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              className: "studio-input",
              value: r.metadata.author,
              onChange: (j) => ct("author", j.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
          "Timestamp",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              className: "studio-input",
              value: r.metadata.timestamp,
              onChange: (j) => ct("timestamp", j.target.value)
            }
          )
        ] })
      ] })
    ] }),
    v && /* @__PURE__ */ d.jsxs(
      "form",
      {
        className: "studio-card studio-card--accent",
        "data-ta-esc-trap": "true",
        onSubmit: _t,
        children: [
          /* @__PURE__ */ d.jsxs("div", { className: "studio-card-title", children: [
            /* @__PURE__ */ d.jsxs("span", { children: [
              "CONFIGURE ",
              v.lockType.toUpperCase(),
              " SPAN"
            ] }),
            /* @__PURE__ */ d.jsxs(
              "button",
              {
                type: "button",
                className: "studio-btn studio-btn--sm",
                onClick: () => p(null),
                children: [
                  /* @__PURE__ */ d.jsx(Dn, { size: 12 }),
                  "Cancel"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ d.jsxs("div", { style: { fontSize: 12, marginBottom: 8, color: "var(--ta-text)" }, children: [
            "Target text: ",
            /* @__PURE__ */ d.jsxs("code", { children: [
              "“",
              v.selectedText,
              "”"
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "studio-form-grid", children: [
            /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
              "GM Note / Label",
              /* @__PURE__ */ d.jsx(
                "input",
                {
                  className: "studio-input",
                  value: y,
                  onChange: (j) => _(j.target.value)
                }
              )
            ] }),
            v.lockType === "password" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
                "Passphrase (case-insensitive)",
                /* @__PURE__ */ d.jsx(
                  "input",
                  {
                    className: "studio-input",
                    value: A,
                    onChange: (j) => h(j.target.value),
                    required: !0
                  }
                )
              ] }),
              /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
                "Hint (optional)",
                /* @__PURE__ */ d.jsx(
                  "input",
                  {
                    className: "studio-input",
                    value: T,
                    onChange: (j) => q(j.target.value)
                  }
                )
              ] })
            ] }),
            v.lockType === "corrupted" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
                "Buffer Sync Mode",
                /* @__PURE__ */ d.jsxs(
                  "select",
                  {
                    className: "studio-select",
                    value: F,
                    onChange: (j) => nt(j.target.value),
                    children: [
                      /* @__PURE__ */ d.jsx("option", { value: "free", children: "free (click anywhere)" }),
                      /* @__PURE__ */ d.jsx("option", { value: "row-col", children: "row-col (alternating axis)" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
                "Sequence Length",
                /* @__PURE__ */ d.jsxs(
                  "select",
                  {
                    className: "studio-select",
                    value: $,
                    onChange: (j) => dt(Number(j.target.value) === 4 ? 4 : 3),
                    children: [
                      /* @__PURE__ */ d.jsx("option", { value: 3, children: "3 bytes" }),
                      /* @__PURE__ */ d.jsx("option", { value: 4, children: "4 bytes" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
                "Cooldown (ms)",
                /* @__PURE__ */ d.jsx(
                  "input",
                  {
                    className: "studio-input",
                    type: "number",
                    min: 500,
                    step: 500,
                    value: mt,
                    onChange: (j) => W(Number(j.target.value) || 5e3)
                  }
                )
              ] }),
              /* @__PURE__ */ d.jsxs("label", { className: "studio-field", children: [
                "Seed",
                /* @__PURE__ */ d.jsx(
                  "input",
                  {
                    className: "studio-input",
                    type: "number",
                    value: Z,
                    onChange: (j) => ot(Number(j.target.value) || 1337)
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ d.jsx("div", { style: { marginTop: 10, display: "flex", justifyContent: "flex-end", gap: 6 }, children: /* @__PURE__ */ d.jsxs("button", { type: "submit", className: "studio-btn studio-btn--primary", children: [
            /* @__PURE__ */ d.jsx(Ky, { size: 14 }),
            "Apply ",
            v.lockType,
            " Lock"
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ d.jsxs("div", { className: "studio-card", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "studio-card-title", children: [
        /* @__PURE__ */ d.jsx("span", { children: "CONTENT BLOCKS & INLINE REDACTION HIGHLIGHTER" }),
        /* @__PURE__ */ d.jsxs("div", { style: { display: "flex", gap: 5, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm",
              onClick: () => it("heading"),
              children: [
                /* @__PURE__ */ d.jsx(ag, { size: 12 }),
                "Heading"
              ]
            }
          ),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm",
              onClick: () => it("paragraph"),
              children: [
                /* @__PURE__ */ d.jsx(Vy, { size: 12 }),
                "Paragraph"
              ]
            }
          ),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm",
              onClick: () => it("kv-grid"),
              children: [
                /* @__PURE__ */ d.jsx(Sg, { size: 12 }),
                "KV Grid"
              ]
            }
          ),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm",
              onClick: () => it("transcript-line"),
              children: [
                /* @__PURE__ */ d.jsx(Pr, { size: 12 }),
                "Transcript"
              ]
            }
          )
        ] })
      ] }),
      r.blocks.map((j) => /* @__PURE__ */ d.jsxs("div", { className: "studio-block-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "studio-block-header", children: [
          /* @__PURE__ */ d.jsx("strong", { children: j.type.toUpperCase() }),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm studio-btn--danger",
              onClick: () => J(j.id),
              title: `Delete ${j.type} block`,
              children: [
                /* @__PURE__ */ d.jsx(ph, { size: 12 }),
                "Delete"
              ]
            }
          )
        ] }),
        j.type === "heading" && /* @__PURE__ */ d.jsx(
          "input",
          {
            className: "studio-input",
            style: { width: "100%" },
            value: j.text,
            onChange: (D) => V(
              j.id,
              (B) => B.type === "heading" ? { ...B, text: D.target.value } : B
            )
          }
        ),
        j.type === "paragraph" && (() => {
          const D = Rn(j.segments);
          return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx(
              "textarea",
              {
                className: "studio-textarea",
                value: D,
                onSelect: (B) => R(j.id, B.currentTarget),
                onChange: (B) => V(
                  j.id,
                  (L) => L.type === "paragraph" ? { ...L, segments: [{ kind: "text", text: B.target.value }] } : L
                )
              }
            ),
            /* @__PURE__ */ d.jsxs("div", { className: "studio-highlighter-bar", children: [
              /* @__PURE__ */ d.jsx("span", { className: "studio-muted", children: "Highlight text (or whole block):" }),
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm",
                  onClick: () => ft(j.id, D, "redacted"),
                  children: [
                    /* @__PURE__ */ d.jsx(Pp, { size: 12 }),
                    "Mark Redacted"
                  ]
                }
              ),
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm",
                  onClick: () => ft(j.id, D, "password"),
                  children: [
                    /* @__PURE__ */ d.jsx(wn, { size: 12 }),
                    "Password Lock"
                  ]
                }
              ),
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm",
                  onClick: () => ft(j.id, D, "corrupted"),
                  children: [
                    /* @__PURE__ */ d.jsx(Wp, { size: 12 }),
                    "Corrupt Sector"
                  ]
                }
              )
            ] }),
            Bt(j.segments)
          ] });
        })(),
        j.type === "kv-grid" && /* @__PURE__ */ d.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
          j.entries.map((D, B) => /* @__PURE__ */ d.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 6 }, children: [
            /* @__PURE__ */ d.jsx(
              "input",
              {
                className: "studio-input",
                value: D.key,
                onChange: (L) => V(
                  j.id,
                  (I) => I.type === "kv-grid" ? {
                    ...I,
                    entries: I.entries.map(
                      (ht, Jt) => Jt === B ? { ...ht, key: L.target.value } : ht
                    )
                  } : I
                )
              }
            ),
            /* @__PURE__ */ d.jsx(
              "input",
              {
                className: "studio-input",
                value: Rn(D.value),
                onChange: (L) => V(
                  j.id,
                  (I) => I.type === "kv-grid" ? {
                    ...I,
                    entries: I.entries.map(
                      (ht, Jt) => Jt === B ? { ...ht, value: [{ kind: "text", text: L.target.value }] } : ht
                    )
                  } : I
                )
              }
            ),
            /* @__PURE__ */ d.jsx(
              "button",
              {
                type: "button",
                className: "studio-btn studio-btn--sm studio-btn--icon studio-btn--danger",
                onClick: () => V(
                  j.id,
                  (L) => L.type === "kv-grid" ? { ...L, entries: L.entries.filter((I, ht) => ht !== B) } : L
                ),
                title: "Remove row",
                "aria-label": "Remove key-value row",
                children: /* @__PURE__ */ d.jsx(Dn, { size: 12 })
              }
            )
          ] }, B)),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm",
              style: { alignSelf: "flex-start" },
              onClick: () => V(
                j.id,
                (D) => D.type === "kv-grid" ? {
                  ...D,
                  entries: [
                    ...D.entries,
                    { key: "KEY", value: [{ kind: "text", text: "Value" }] }
                  ]
                } : D
              ),
              children: [
                /* @__PURE__ */ d.jsx(dg, { size: 12 }),
                "Add Row"
              ]
            }
          )
        ] }),
        j.type === "transcript-line" && (() => {
          const D = Rn(j.segments);
          return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsxs("div", { style: { display: "grid", gridTemplateColumns: "90px 1fr", gap: 6, marginBottom: 6 }, children: [
              /* @__PURE__ */ d.jsx(
                "input",
                {
                  className: "studio-input",
                  value: j.timestamp,
                  placeholder: "00:00",
                  onChange: (B) => V(
                    j.id,
                    (L) => L.type === "transcript-line" ? { ...L, timestamp: B.target.value } : L
                  )
                }
              ),
              /* @__PURE__ */ d.jsx(
                "input",
                {
                  className: "studio-input",
                  value: j.speaker,
                  placeholder: "SPEAKER",
                  onChange: (B) => V(
                    j.id,
                    (L) => L.type === "transcript-line" ? { ...L, speaker: B.target.value } : L
                  )
                }
              )
            ] }),
            /* @__PURE__ */ d.jsx(
              "textarea",
              {
                className: "studio-textarea",
                style: { minHeight: 52 },
                value: D,
                onSelect: (B) => R(j.id, B.currentTarget),
                onChange: (B) => {
                  const L = B.target.value;
                  V(
                    j.id,
                    (I) => I.type === "transcript-line" ? {
                      ...I,
                      segments: [{ kind: "text", text: L }],
                      barHeights: ql(L, I.id.length * 97)
                    } : I
                  );
                }
              }
            ),
            /* @__PURE__ */ d.jsxs("div", { className: "studio-highlighter-bar", children: [
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm",
                  onClick: () => ft(j.id, D, "redacted"),
                  children: [
                    /* @__PURE__ */ d.jsx(Pp, { size: 12 }),
                    "Mark Redacted"
                  ]
                }
              ),
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm",
                  onClick: () => ft(j.id, D, "password"),
                  children: [
                    /* @__PURE__ */ d.jsx(wn, { size: 12 }),
                    "Password Lock"
                  ]
                }
              ),
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm",
                  onClick: () => ft(j.id, D, "corrupted"),
                  children: [
                    /* @__PURE__ */ d.jsx(Wp, { size: 12 }),
                    "Corrupt Sector"
                  ]
                }
              )
            ] }),
            Bt(j.segments)
          ] });
        })()
      ] }, j.id))
    ] })
  ] });
}, e1 = ({ doc: r, showGmSim: s = !0 }) => {
  var st;
  const [c, o] = Q.useState(r), [g, S] = Q.useState(/* @__PURE__ */ new Set()), [v, p] = Q.useState(null), [y, _] = Q.useState(""), [A, h] = Q.useState(null), [T, q] = Q.useState(!1), [F, nt] = Q.useState({}), [$, dt] = Q.useState({}), [mt, W] = Q.useState(0), [Z, ot] = Q.useState(!1), [ct, V] = Q.useState(!1), [J, it] = Q.useState(0), R = Q.useRef({}), ft = Q.useRef(/* @__PURE__ */ new Set()), _t = (k, Y) => {
    const at = setTimeout(() => {
      ft.current.delete(at), k();
    }, Y);
    return ft.current.add(at), at;
  };
  Q.useEffect(() => {
    const k = ft.current;
    return () => {
      for (const Y of k)
        clearTimeout(Y);
      k.clear();
    };
  }, []), Q.useEffect(() => {
    if (!v) return;
    const k = (Y) => {
      Y.key === "Escape" && (Y.stopPropagation(), p(null));
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [v]);
  const Ot = Q.useMemo(() => new oo(), []), Bt = kn(c.metadata.theme), j = Q.useMemo(
    () => kg(c.metadata.customCssVars),
    [c.metadata.customCssVars]
  );
  Q.useEffect(() => {
    Ot.muted = Z;
  }, [Ot, Z]), Q.useEffect(() => {
    o((k) => {
      if (k.metadata.id !== r.metadata.id)
        return p(null), V(!1), it(0), r;
      const Y = {};
      for (const [at, X] of Object.entries(r.spans)) {
        const tt = k.spans[at];
        Y[at] = tt && !tt.locked && X.locked ? { ...X, locked: !1, unlockedBy: tt.unlockedBy, unlockedAt: tt.unlockedAt } : { ...X };
      }
      return { ...r, spans: Y };
    });
  }, [r]);
  const D = Q.useMemo(
    () => c.blocks.filter(
      (k) => k.type === "transcript-line"
    ),
    [c.blocks]
  );
  Q.useEffect(() => {
    if (!ct || D.length === 0) return;
    const k = D[J], Y = D[J + 1];
    if (!k) {
      V(!1);
      return;
    }
    const at = R.current[k.id];
    at && typeof at.scrollIntoView == "function" && at.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const X = bh(
      Rn(k.segments),
      k.timestamp,
      Y == null ? void 0 : Y.timestamp
    ), tt = setTimeout(() => {
      J + 1 < D.length ? it((ie) => ie + 1) : V(!1);
    }, X);
    return () => clearTimeout(tt);
  }, [ct, J, D]);
  const B = (k) => {
    S((Y) => new Set(Y).add(k)), _t(() => {
      S((Y) => {
        const at = new Set(Y);
        return at.delete(k), at;
      });
    }, 700);
  }, L = (k, Y) => {
    o((at) => Vg(at, k, Y)), B(k), Y === "gm" ? Ot.declassify(c.metadata.theme) : Ot.unlocked(), v === k && p(null);
  }, I = (k) => {
    const Y = c.spans[k];
    if (!(!Y || !Y.locked)) {
      if (Y.type === "corrupted" && v === k) {
        W((at) => at + 1), _t(() => L(k, "gm"), 320);
        return;
      }
      L(k, "gm");
    }
  }, ht = () => {
    o((k) => Xg(k));
    for (const k of Object.keys(c.spans))
      B(k);
    Ot.declassify(c.metadata.theme), p(null);
  }, Jt = () => {
    o((k) => {
      let Y = k;
      for (const at of Object.keys(k.spans))
        Y = lh(Y, at);
      return Y;
    }), p(null), nt({}), dt({});
  }, Ae = (k) => {
    k.locked && (Ot.tick(), k.type !== "redacted" && (p(k.id), _(""), h(null)));
  }, ea = (k, Y) => {
    k.preventDefault();
    const at = Date.now(), X = $[Y.id] ?? 0;
    if (at < X) {
      h(`Locked out for ${Math.ceil((X - at) / 1e3)}s.`);
      return;
    }
    if (yh(y, Y.passphraseHash, Y.passphrase)) {
      L(Y.id, "passphrase"), _(""), h(null);
      return;
    }
    Ot.error(), q(!0), _t(() => q(!1), 320);
    const tt = Y.maxAttempts ?? 3, ie = (F[Y.id] ?? 0) + 1;
    if (ie >= tt) {
      const Re = Y.cooldownMs ?? 5e3;
      dt((Qt) => ({ ...Qt, [Y.id]: Date.now() + Re })), nt((Qt) => ({ ...Qt, [Y.id]: 0 })), h(`Access denied. Cooldown active (${Math.round(Re / 1e3)}s).`);
    } else
      nt((Re) => ({ ...Re, [Y.id]: ie })), h(`Access denied (${tt - ie} attempts left).`);
  }, x = (k) => k.map((Y, at) => {
    if (Y.kind === "text")
      return /* @__PURE__ */ d.jsx(Wr.Fragment, { children: Y.text }, at);
    const X = c.spans[Y.spanId];
    if (!X)
      return /* @__PURE__ */ d.jsx(Wr.Fragment, { children: Y.text }, at);
    const tt = X.locked, ie = g.has(X.id), Re = [
      "cs-span",
      `cs-span--${X.type}`,
      tt ? "cs-span--locked" : "cs-span--unlocked",
      ie ? "cs-span--just-revealed" : ""
    ].filter(Boolean).join(" "), Qt = tt ? ro(Y.text, X.type) : Y.text, It = tt ? X.type === "redacted" ? `Redacted (${X.label || "GM Declassify required"})` : X.type === "password" ? `Password Locked — click to enter passphrase${X.passphraseHint ? ` (Hint: ${X.passphraseHint})` : ""}` : "Corrupted Sector — click to run Buffer Sync" : `Unlocked via ${X.unlockedBy ?? "gm"}`;
    return tt ? /* @__PURE__ */ d.jsx(
      "button",
      {
        type: "button",
        className: Re,
        title: It,
        "aria-label": It,
        onClick: () => Ae(X),
        children: Qt
      },
      `${Y.spanId}-${at}`
    ) : /* @__PURE__ */ d.jsx(
      "span",
      {
        className: Re,
        title: It,
        children: Qt
      },
      `${Y.spanId}-${at}`
    );
  }), H = v ? c.spans[v] : null, ut = Object.values(c.spans);
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs("div", { className: "studio-preview-toolbar", children: [
      /* @__PURE__ */ d.jsx(
        "strong",
        {
          style: {
            fontSize: 11,
            letterSpacing: "0.08em",
            color: "var(--ta-text-muted)"
          },
          children: "LIVE PLAYER PREVIEW"
        }
      ),
      /* @__PURE__ */ d.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--sm",
            onClick: () => ot((k) => !k),
            children: [
              Z ? /* @__PURE__ */ d.jsx(Og, { size: 12 }) : /* @__PURE__ */ d.jsx(_g, { size: 12 }),
              Z ? "Muted" : "Synth Audio"
            ]
          }
        ),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--sm studio-btn--live-soft",
            onClick: ht,
            children: [
              /* @__PURE__ */ d.jsx(rs, { size: 12 }),
              "Declassify All"
            ]
          }
        ),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--sm",
            onClick: Jt,
            children: [
              /* @__PURE__ */ d.jsx(wn, { size: 12 }),
              "Re-Lock All"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ d.jsx(
      "div",
      {
        "data-artifact-theme": Bt,
        style: j,
        children: /* @__PURE__ */ d.jsxs("div", { className: "cs-doc", children: [
          /* @__PURE__ */ d.jsxs("div", { className: "cs-doc-header", children: [
            /* @__PURE__ */ d.jsxs("div", { className: "cs-doc-meta-left", children: [
              /* @__PURE__ */ d.jsxs("div", { className: "cs-doc-caseid", children: [
                c.metadata.caseId,
                " // ",
                c.documentType.toUpperCase()
              ] }),
              /* @__PURE__ */ d.jsx("h2", { className: "cs-doc-title", children: c.metadata.title }),
              /* @__PURE__ */ d.jsxs("div", { className: "cs-doc-byline", children: [
                c.metadata.author,
                " • ",
                c.metadata.timestamp
              ] })
            ] }),
            /* @__PURE__ */ d.jsx("span", { className: "cs-classification-stamp", children: c.metadata.classificationLevel })
          ] }),
          D.length > 0 && /* @__PURE__ */ d.jsxs("div", { className: "cs-transcript-controls", children: [
            /* @__PURE__ */ d.jsxs(
              "button",
              {
                type: "button",
                className: "cs-transcript-play-btn",
                style: { display: "inline-flex", alignItems: "center", gap: 5 },
                onClick: () => {
                  !ct && J >= D.length - 1 && it(0), V((k) => !k);
                },
                children: [
                  ct ? /* @__PURE__ */ d.jsx(cg, { size: 12 }) : /* @__PURE__ */ d.jsx(og, { size: 12 }),
                  ct ? "PAUSE TRANSCRIPT" : "PLAY TRANSCRIPT"
                ]
              }
            ),
            /* @__PURE__ */ d.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: Math.max(0, D.length - 1),
                value: J,
                onChange: (k) => it(Number(k.target.value)),
                style: { flex: 1 },
                "aria-label": "Transcript scrubber"
              }
            ),
            /* @__PURE__ */ d.jsxs("span", { style: { fontVariantNumeric: "tabular-nums", opacity: 0.8 }, children: [
              ((st = D[J]) == null ? void 0 : st.timestamp) ?? "00:00",
              " (",
              J + 1,
              "/",
              D.length,
              ")"
            ] })
          ] }),
          c.blocks.map((k) => {
            if (k.type === "heading")
              return /* @__PURE__ */ d.jsx(
                "div",
                {
                  className: `cs-block-heading cs-block-heading--${k.level}`,
                  children: k.text
                },
                k.id
              );
            if (k.type === "paragraph")
              return /* @__PURE__ */ d.jsx("p", { className: "cs-block-paragraph", children: x(k.segments) }, k.id);
            if (k.type === "kv-grid")
              return /* @__PURE__ */ d.jsx("div", { className: "cs-kv-grid", children: k.entries.map((Y, at) => /* @__PURE__ */ d.jsxs("div", { className: "cs-kv-item", children: [
                /* @__PURE__ */ d.jsx("span", { className: "cs-kv-key", children: Y.key }),
                /* @__PURE__ */ d.jsx("span", { children: x(Y.value) })
              ] }, at)) }, k.id);
            if (k.type === "transcript-line") {
              const Y = D.findIndex((X) => X.id === k.id), at = ct && Y === J;
              return /* @__PURE__ */ d.jsxs(
                "div",
                {
                  ref: (X) => {
                    R.current[k.id] = X;
                  },
                  className: `cs-transcript-line ${at ? "is-active" : ""}`,
                  onClick: () => it(Y),
                  children: [
                    /* @__PURE__ */ d.jsx("div", { className: "cs-transcript-ts", children: k.timestamp }),
                    /* @__PURE__ */ d.jsxs("div", { children: [
                      /* @__PURE__ */ d.jsx("div", { className: "cs-transcript-speaker", children: k.speaker }),
                      /* @__PURE__ */ d.jsx("div", { children: x(k.segments) }),
                      /* @__PURE__ */ d.jsx("div", { className: "cs-waveform", "aria-hidden": "true", children: k.barHeights.map((X, tt) => /* @__PURE__ */ d.jsx(
                        "span",
                        {
                          className: "cs-waveform-bar",
                          style: {
                            height: `${Math.round(X * 100)}%`,
                            "--bar-idx": tt
                          }
                        },
                        tt
                      )) })
                    ] })
                  ]
                },
                k.id
              );
            }
            return null;
          }),
          H && H.locked && H.type === "password" && /* @__PURE__ */ d.jsx("div", { className: "studio-popover-overlay", "data-ta-esc-trap": "true", children: /* @__PURE__ */ d.jsxs(
            "form",
            {
              className: `cs-pass-popover ${T ? "cs-shake" : ""}`,
              onSubmit: (k) => ea(k, H),
              children: [
                /* @__PURE__ */ d.jsxs("div", { className: "cs-bsync-header", children: [
                  /* @__PURE__ */ d.jsx("span", { className: "cs-bsync-title", children: "PASSPHRASE REQUIRED" }),
                  /* @__PURE__ */ d.jsx(
                    "button",
                    {
                      type: "button",
                      className: "cs-bsync-icon-btn",
                      onClick: () => p(null),
                      "aria-label": "Close passphrase prompt",
                      children: /* @__PURE__ */ d.jsx(Dn, { size: 13 })
                    }
                  )
                ] }),
                H.passphraseHint && /* @__PURE__ */ d.jsxs("div", { className: "cs-pass-popover-hint", children: [
                  "Hint: ",
                  H.passphraseHint
                ] }),
                /* @__PURE__ */ d.jsxs("div", { className: "cs-pass-popover-row", children: [
                  /* @__PURE__ */ d.jsx(
                    "input",
                    {
                      className: "cs-pass-input",
                      type: "text",
                      value: y,
                      onChange: (k) => _(k.target.value),
                      placeholder: "Enter keyword...",
                      autoFocus: !0
                    }
                  ),
                  /* @__PURE__ */ d.jsx("button", { type: "submit", className: "cs-pass-submit", children: "UNLOCK" })
                ] }),
                A && /* @__PURE__ */ d.jsx("div", { className: "cs-pass-error", role: "status", "aria-live": "polite", children: A })
              ]
            }
          ) }),
          H && H.locked && H.type === "corrupted" && H.corruption && /* @__PURE__ */ d.jsx("div", { "data-ta-esc-trap": "true", children: /* @__PURE__ */ d.jsx(
            Pg,
            {
              config: H.corruption,
              audio: Ot,
              title: H.label || "BUFFER SYNC",
              forceSignal: mt,
              onComplete: (k) => {
                k.forced || L(H.id, "decrypt");
              },
              onClose: () => p(null)
            }
          ) })
        ] })
      }
    ),
    s && /* @__PURE__ */ d.jsxs("div", { className: "studio-gm-sim", children: [
      /* @__PURE__ */ d.jsx("div", { className: "studio-card-title", children: /* @__PURE__ */ d.jsxs("span", { children: [
        "SIMULATED GM DECLASSIFY CONTROLS (",
        ut.length,
        " SPANS)"
      ] }) }),
      ut.length === 0 ? /* @__PURE__ */ d.jsx("div", { className: "studio-muted", children: "Highlight text in the editor to add redacted, password, or corrupted spans." }) : ut.map((k) => /* @__PURE__ */ d.jsxs("div", { className: "studio-gm-row", children: [
        /* @__PURE__ */ d.jsxs("div", { children: [
          /* @__PURE__ */ d.jsx("strong", { style: { color: "var(--ta-text)" }, children: k.id }),
          " ",
          /* @__PURE__ */ d.jsxs("span", { className: "studio-muted", style: { fontSize: 11 }, children: [
            "[",
            k.type,
            "] ",
            k.label ? `— ${k.label}` : ""
          ] })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ d.jsx(
            "span",
            {
              className: `studio-badge ${k.locked ? "studio-badge--warn" : "studio-badge--ok"}`,
              children: k.locked ? "LOCKED" : `OPEN (${k.unlockedBy})`
            }
          ),
          k.locked ? /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm studio-btn--live-soft",
              onClick: () => I(k.id),
              children: [
                /* @__PURE__ */ d.jsx(rs, { size: 12 }),
                "Declassify"
              ]
            }
          ) : /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn--sm",
              onClick: () => o((Y) => lh(Y, k.id)),
              children: [
                /* @__PURE__ */ d.jsx(wn, { size: 12 }),
                "Re-Lock"
              ]
            }
          )
        ] })
      ] }, k.id))
    ] })
  ] });
}, a1 = 40;
function l1(r) {
  const c = (typeof r.composedPath == "function" ? r.composedPath() : [])[0] ?? r.target;
  if (!c || typeof c != "object") return !1;
  const o = typeof c.tagName == "string" ? c.tagName.toUpperCase() : "";
  return !!(o === "INPUT" || o === "TEXTAREA" || o === "SELECT" || c.isContentEditable);
}
function n1(r = a1) {
  const [s, c] = Q.useState({
    past: [],
    future: []
  }), o = Q.useCallback(
    (p) => {
      c((y) => ({
        past: [...y.past.slice(-(r - 1)), p],
        future: []
      }));
    },
    [r]
  ), g = Q.useCallback(
    (p, y) => {
      c((_) => {
        if (_.past.length === 0) return _;
        const A = _.past[_.past.length - 1], h = _.past.slice(0, -1), T = [p, ..._.future].slice(0, r);
        return y(A), { past: h, future: T };
      });
    },
    [r]
  ), S = Q.useCallback(
    (p, y) => {
      c((_) => {
        if (_.future.length === 0) return _;
        const [A, ...h] = _.future, T = [..._.past.slice(-(r - 1)), p];
        return y(A), { past: T, future: h };
      });
    },
    [r]
  ), v = Q.useCallback(() => {
    c({ past: [], future: [] });
  }, []);
  return {
    canUndo: s.past.length > 0,
    canRedo: s.future.length > 0,
    undoCount: s.past.length,
    redoCount: s.future.length,
    recordSnapshot: o,
    undo: g,
    redo: S,
    clearHistory: v
  };
}
function i1(r) {
  const s = Q.useRef(r);
  s.current = r, Q.useEffect(() => {
    const c = (o) => {
      const g = o.ctrlKey || o.metaKey, S = o.key.toLowerCase();
      if (g && S === "s" && s.current.onSave) {
        o.preventDefault(), s.current.onSave();
        return;
      }
      if (o.key === "Escape" && s.current.onEscape) {
        s.current.onEscape();
        return;
      }
      if (!(!g || o.altKey) && !l1(o)) {
        if (S === "z" && !o.shiftKey && s.current.onUndo) {
          o.preventDefault(), s.current.onUndo();
          return;
        }
        (S === "y" || S === "z" && o.shiftKey) && s.current.onRedo && (o.preventDefault(), s.current.onRedo());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, []);
}
const zt = "casefile-studio", Un = "tabletop-artifacts-lib", fo = "publicCasefiles", mo = "runtimeState", fs = "__CasefileStudio_GM_Vault__", po = "fullCasefiles", Ch = "Tabletop Artifacts", Nh = "Casefile Studio";
function ho() {
  const r = game.modules.get(Un), s = r != null && r.active ? r.api : void 0;
  return (s == null ? void 0 : s.journals) ?? null;
}
function u1() {
  game.settings.register(zt, fo, {
    scope: "world",
    config: !1,
    type: Array,
    default: []
  }), game.settings.register(zt, mo, {
    scope: "world",
    config: !1,
    type: Object,
    default: {}
  });
}
function be() {
  var s;
  const r = (s = game.users) == null ? void 0 : s.activeGM;
  return !!(r && game.user && r.id === game.user.id);
}
function fh() {
  var r;
  return !!((r = game.users) != null && r.activeGM);
}
function hl() {
  const r = game.users;
  return r ? Array.isArray(r.contents) ? r.contents.filter((s) => !s.isGM) : typeof r.filter == "function" ? r.filter((s) => !s.isGM) : [] : [];
}
function s1() {
  var s;
  const r = ho();
  return r ? r.findSecretJournal(fs) : (s = game.journal) == null ? void 0 : s.find((c) => c.name === fs);
}
async function c1() {
  var s;
  if (!((s = game.user) != null && s.isGM)) return null;
  const r = ho();
  return r ? r.ensureSecretJournal({
    moduleId: zt,
    folderName: Nh,
    parentFolderName: Ch,
    journalName: fs,
    defaultFlags: {
      [po]: lo.map((c) => structuredClone(c))
    }
  }) : null;
}
async function r1() {
  if (!be()) return;
  const r = ho();
  r && await r.migrateSecretJournalFolder({
    folderName: Nh,
    parentFolderName: Ch,
    journalName: fs
  });
}
function Ea() {
  var o;
  if (!((o = game.user) != null && o.isGM)) return [];
  const r = s1(), s = r == null ? void 0 : r.getFlag(zt, po);
  if (!Array.isArray(s) || s.length === 0)
    return lo.map((g) => structuredClone(g));
  const c = [];
  for (const g of s) {
    const S = so(g);
    S.ok && c.push(S.value);
  }
  return c.length > 0 ? c : lo.map((g) => structuredClone(g));
}
function o1() {
  const r = game.settings.get(zt, fo);
  if (!Array.isArray(r)) return [];
  const s = [];
  for (const c of r) {
    const o = so(c);
    o.ok && s.push(o.value);
  }
  return s;
}
function Se() {
  const r = game.settings.get(zt, mo);
  return !r || typeof r != "object" ? {} : r;
}
function f1(r, s) {
  return !r || !r.pushedAt ? !1 : r.pushedTo === "all" ? !0 : r.pushedTo.includes(s);
}
function d1(r, s, c) {
  var g;
  const o = /* @__PURE__ */ new Set();
  for (const [S, v] of Object.entries(r.spans)) {
    const p = (g = s == null ? void 0 : s.spans) == null ? void 0 : g[S];
    p ? (p.unlockedFor === "all" || p.unlockedFor.includes(c)) && o.add(S) : v.locked || o.add(S);
  }
  return o;
}
function us(r, s, c) {
  const o = d1(r, s, c);
  return Sh(r, o);
}
async function Ll(r, s) {
  if (!be()) return;
  const c = await c1();
  c && await c.setFlag(zt, po, r);
  const o = r.map((g) => {
    var p;
    const S = s[g.metadata.id], v = /* @__PURE__ */ new Set();
    for (const [y, _] of Object.entries(g.spans)) {
      const A = (p = S == null ? void 0 : S.spans) == null ? void 0 : p[y];
      ((A == null ? void 0 : A.unlockedFor) === "all" || !A && !_.locked) && v.add(y);
    }
    return Sh(g, v);
  });
  await game.settings.set(zt, fo, o), await game.settings.set(zt, mo, s);
}
function m1(r) {
  const s = Se();
  return o1().filter((o) => f1(s[o.metadata.id], r));
}
function Ah() {
  const r = game.modules.get(Un);
  return r != null && r.active ? r.api ?? null : null;
}
function p1() {
  var r;
  return ((r = Ah()) == null ? void 0 : r.live) ?? null;
}
function h1() {
  var r;
  return ((r = Ah()) == null ? void 0 : r.design) ?? null;
}
const v1 = ({
  activeThemeId: r,
  customCssVars: s,
  onSelectTheme: c,
  onChangeColorOverrides: o,
  onResetColorOverrides: g
}) => {
  const S = Q.useRef(null), v = Q.useRef(null), p = Q.useRef(!1);
  return Q.useEffect(() => {
    const y = S.current, _ = h1();
    if (!y || !_) {
      _ || console.error(`[${zt}] "${Un}" v1.3.0+ design API is unavailable.`);
      return;
    }
    const A = _.createThemePicker({
      activeThemeId: r,
      storageKey: "cs-favorite-themes",
      showSearch: !0,
      showFavorites: !0,
      showColorOverrides: !0,
      customCssVars: s,
      onSelectTheme: c,
      onChangeColorOverrides: o,
      onResetColorOverrides: g
    });
    return v.current = A, y.replaceChildren(A.element), p.current = !0, () => {
      p.current = !1, A.destroy(), v.current = null;
    };
  }, []), Q.useEffect(() => {
    var y;
    p.current && ((y = v.current) == null || y.update({
      activeThemeId: r,
      customCssVars: s,
      onSelectTheme: c,
      onChangeColorOverrides: o,
      onResetColorOverrides: g
    }));
  }, [
    r,
    s,
    c,
    o,
    g
  ]), /* @__PURE__ */ d.jsx("div", { ref: S });
}, y1 = (r) => `Push to Selected (${r})`, g1 = ({
  title: r,
  broadcastAllLabel: s,
  broadcastSelectedLabel: c,
  closeAllLabel: o,
  broadcastIcon: g,
  disabled: S,
  initialMode: v,
  initialSelectedUserIds: p,
  onBroadcast: y,
  onCloseAll: _,
  onSelectionChange: A
}) => {
  const h = Q.useRef(null), T = Q.useRef(null), q = Q.useRef(!1);
  return Q.useEffect(() => {
    const F = h.current, nt = p1();
    if (!F || !nt) {
      nt || console.error(`[${zt}] "${Un}" v1.2.0+ live API is unavailable.`);
      return;
    }
    const $ = nt.createBroadcastCard({
      title: r,
      broadcastAllLabel: s,
      broadcastSelectedLabel: c,
      closeAllLabel: o,
      broadcastIcon: g,
      disabled: S,
      initialMode: v,
      initialSelectedUserIds: p,
      onBroadcast: y,
      onCloseAll: _,
      onSelectionChange: A
    });
    return T.current = $, F.replaceChildren($.element), q.current = !0, () => {
      q.current = !1, $.destroy(), T.current = null;
    };
  }, []), Q.useEffect(() => {
    var F;
    q.current && ((F = T.current) == null || F.update({
      title: r,
      broadcastAllLabel: s,
      broadcastSelectedLabel: c,
      closeAllLabel: o,
      broadcastIcon: g,
      disabled: S,
      onBroadcast: y,
      onCloseAll: _,
      onSelectionChange: A
    }));
  }, [
    r,
    s,
    c,
    o,
    g,
    S,
    y,
    _,
    A
  ]), /* @__PURE__ */ d.jsx("div", { ref: h });
}, b1 = ({
  socket: r,
  onPickFile: s,
  subscribeRefresh: c
}) => {
  const [o] = Q.useState(() => Ea()), [g, S] = Q.useState(o), [v, p] = Q.useState(
    () => {
      var G;
      return ((G = o[0]) == null ? void 0 : G.metadata.id) ?? "";
    }
  ), [y, _] = Q.useState(!1), [A, h] = Q.useState(!1), [T, q] = Q.useState(() => Se()), [F, nt] = Q.useState(!1), [$, dt] = Q.useState("editor"), [mt, W] = Q.useState({
    mode: "all",
    userIds: void 0
  }), [Z, ot] = Q.useState(null), [ct, V] = Q.useState(null), J = Q.useRef(null), it = n1();
  Q.useEffect(() => c(() => {
    q(Se());
  }), [c]);
  const R = Q.useMemo(
    () => g.find((G) => G.metadata.id === v) ?? g[0],
    [g, v]
  ), ft = hl(), _t = Q.useMemo(() => {
    const G = /* @__PURE__ */ new Map();
    for (const et of ft)
      G.set(et.id, et.name);
    return G;
  }, [ft]), Ot = () => mt.mode === "all" ? null : mt.userIds ?? [], Bt = Q.useCallback(
    (G) => {
      R && (S(
        (et) => et.map((yt) => yt.metadata.id === R.metadata.id ? G : yt)
      ), G.metadata.id !== v && p(G.metadata.id), _(!0));
    },
    [R, v]
  ), j = Q.useCallback(
    (G) => {
      R && (it.recordSnapshot(R), Bt(G));
    },
    [R, Bt, it]
  ), D = Q.useCallback(
    (G) => {
      if (!R) return;
      const et = kn(G);
      et !== R.metadata.theme && j({
        ...R,
        metadata: {
          ...R.metadata,
          theme: et
        }
      });
    },
    [R, j]
  ), B = Q.useCallback(
    (G) => {
      if (!R) return;
      const et = wg(G), yt = { ...R.metadata };
      et ? yt.customCssVars = et : delete yt.customCssVars, j({
        ...R,
        metadata: yt
      });
    },
    [R, j]
  ), L = Q.useCallback(() => {
    if (!R || !R.metadata.customCssVars) return;
    const G = { ...R.metadata };
    delete G.customCssVars, j({
      ...R,
      metadata: G
    });
  }, [R, j]), I = Q.useCallback(() => {
    R && it.undo(R, Bt);
  }, [R, it, Bt]), ht = Q.useCallback(() => {
    R && it.redo(R, Bt);
  }, [R, it, Bt]), Jt = (G) => {
    if (G !== v) {
      if (y) {
        if (!window.confirm(
          "You have unsaved changes. Discard unsaved edits and switch casefiles?"
        )) return;
        const yt = Ea();
        S(yt), _(!1);
      }
      it.clearHistory(), p(G);
    }
  }, Ae = () => {
    const G = Kg(
      "dossier",
      (R == null ? void 0 : R.metadata.theme) ?? "evidence"
    );
    S((et) => [...et, G]), it.clearHistory(), p(G.metadata.id), _(!0), V(`Created draft "${G.metadata.title}". Click Save to persist.`);
  }, ea = () => {
    var yt;
    if (!R || g.length <= 1) return;
    const G = y ? `You have unsaved changes. Delete "${R.metadata.title}" anyway?` : `Delete "${R.metadata.title}" from drafts? Click Save afterwards to persist.`;
    if (!window.confirm(G)) return;
    const et = g.filter((Wt) => Wt.metadata.id !== R.metadata.id);
    S(et), it.clearHistory(), p(((yt = et[0]) == null ? void 0 : yt.metadata.id) ?? ""), _(!0), V(`Removed "${R.metadata.title}" from drafts. Click Save to persist.`);
  }, x = Q.useCallback(async () => {
    var G, et;
    if (!be())
      return (G = ui.notifications) == null || G.warn("Only the Active GM can save world casefiles."), !1;
    h(!0), ot(null);
    try {
      return await r.gmSaveCasefiles(g), _(!1), q(Se()), (et = ui.notifications) == null || et.info("Casefiles saved to GM vault and synced."), V("Saved to GM vault."), !0;
    } catch (yt) {
      return ot(`Failed to save casefiles: ${String(yt)}`), !1;
    } finally {
      h(!1);
    }
  }, [g, r]);
  i1({
    onUndo: I,
    onRedo: ht,
    onSave: () => {
      A || x();
    },
    onEscape: () => {
      Z ? ot(null) : ct && V(null);
    }
  });
  const H = Q.useCallback(
    async (G) => {
      var yt, Wt, we;
      if (!R) return;
      if (!be()) {
        (yt = ui.notifications) == null || yt.warn("Only the Active GM can push casefiles.");
        return;
      }
      const et = G !== void 0 ? G : mt.mode === "all" ? null : mt.userIds ?? [];
      if (et && et.length === 0) {
        (Wt = ui.notifications) == null || Wt.warn('Select at least one player or choose "All Players".'), nt(!0);
        return;
      }
      y && !await x() || (await r.gmPushCasefile(R.metadata.id, et), q(Se()), (we = ui.notifications) == null || we.info(`Pushed "${R.metadata.title}" to player terminal.`), V(`Pushed "${R.metadata.title}" to targeted players.`));
    },
    [R, y, x, mt, r]
  ), ut = Q.useCallback(() => {
    var G, et;
    if (!be()) {
      (G = ui.notifications) == null || G.warn("Only the Active GM can close player terminals.");
      return;
    }
    r.gmCloseTerminal(), (et = ui.notifications) == null || et.info("Closed evidence terminal for all players."), V("Closed evidence terminal for all players.");
  }, [r]), st = Q.useCallback(
    ({ mode: G, userIds: et }) => H(G === "selected" ? et ?? [] : null),
    [H]
  ), k = Q.useCallback((G) => {
    W(G);
  }, []), Y = () => {
    if (!R) return;
    const G = new Blob([JSON.stringify(R, null, 2)], {
      type: "application/json"
    }), et = URL.createObjectURL(G), yt = document.createElement("a"), Wt = R.metadata.caseId.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "") || R.metadata.id;
    yt.href = et, yt.download = `${Wt}.casefile.json`, yt.click(), URL.revokeObjectURL(et);
  }, at = async (G) => {
    var yt;
    const et = (yt = G.target.files) == null ? void 0 : yt[0];
    if (G.target.value = "", !!et)
      try {
        const Wt = await et.text(), we = JSON.parse(Wt), se = so(we);
        if (!se.ok) {
          ot(`Invalid .casefile.json: ${se.errors.join(" ")}`);
          return;
        }
        ot(null), S((Ta) => Ta.some((aa) => aa.metadata.id === se.value.metadata.id) ? Ta.map((aa) => aa.metadata.id === se.value.metadata.id ? se.value : aa) : [...Ta, se.value]), it.clearHistory(), p(se.value.metadata.id), _(!0), V(`Imported "${se.value.metadata.title}". Click Save to persist.`);
      } catch (Wt) {
        ot(`Failed to parse JSON: ${String(Wt)}`);
      }
  }, X = async (G) => {
    var yt;
    if (!R || y && !await x())
      return;
    const et = Ot();
    if (et && et.length === 0) {
      (yt = ui.notifications) == null || yt.warn('Select at least one player or choose "All Players".');
      return;
    }
    await r.gmDeclassifySpan(R.metadata.id, G, et), q(Se());
  }, tt = async (G) => {
    R && (y && !await x() || (await r.gmRelockSpan(R.metadata.id, G, Ot()), q(Se())));
  }, ie = async () => {
    var et;
    if (!R || y && !await x())
      return;
    const G = Ot();
    if (G && G.length === 0) {
      (et = ui.notifications) == null || et.warn('Select at least one player or choose "All Players".');
      return;
    }
    await r.gmDeclassifyAll(R.metadata.id, G), q(Se());
  }, Re = async () => {
    R && (y && !await x() || (await r.gmRelockAll(R.metadata.id, Ot()), q(Se())));
  };
  if (!R)
    return /* @__PURE__ */ d.jsx("div", { className: "studio-shell", children: /* @__PURE__ */ d.jsxs("div", { className: "studio-pane", children: [
      /* @__PURE__ */ d.jsx("p", { children: "No casefiles loaded." }),
      /* @__PURE__ */ d.jsxs("button", { type: "button", className: "studio-btn studio-btn--primary", onClick: Ae, children: [
        /* @__PURE__ */ d.jsx(th, { size: 14 }),
        "New File"
      ] })
    ] }) });
  const Qt = T[R.metadata.id], It = Object.values(R.spans), te = It.filter((G) => {
    var yt;
    const et = (yt = Qt == null ? void 0 : Qt.spans) == null ? void 0 : yt[G.id];
    return !!(et && (et.unlockedFor === "all" || Array.isArray(et.unlockedFor) && et.unlockedFor.length > 0));
  }).length, Lt = Qt != null && Qt.pushedAt ? Qt.pushedTo === "all" ? "Pushed to All Players" : `Pushed to: ${Qt.pushedTo.map((G) => _t.get(G) ?? G).join(", ") || "None"}` : "Not pushed yet";
  return /* @__PURE__ */ d.jsxs("div", { className: "studio-shell", children: [
    /* @__PURE__ */ d.jsxs("header", { className: "studio-topbar studio-topbar--split", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "studio-topbar-left", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "studio-brand", children: [
          /* @__PURE__ */ d.jsx("span", { className: "studio-brand-icon", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(bg, { size: 15 }) }),
          /* @__PURE__ */ d.jsx("h1", { children: "Casefile Studio" })
        ] }),
        /* @__PURE__ */ d.jsx("span", { className: "studio-divider", "aria-hidden": "true" }),
        /* @__PURE__ */ d.jsx(
          "select",
          {
            className: "studio-select studio-doc-select",
            value: R.metadata.id,
            onChange: (G) => Jt(G.target.value),
            "aria-label": "Select World Casefile",
            children: g.map((G) => /* @__PURE__ */ d.jsxs("option", { value: G.metadata.id, children: [
              G.metadata.caseId,
              " — ",
              G.metadata.title
            ] }, G.metadata.id))
          }
        ),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn",
            onClick: Ae,
            title: "Create new casefile",
            children: [
              /* @__PURE__ */ d.jsx(th, { size: 14 }),
              "New"
            ]
          }
        ),
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--icon studio-btn--danger",
            disabled: g.length <= 1,
            onClick: ea,
            title: g.length <= 1 ? "At least one casefile is required" : "Delete active casefile",
            "aria-label": "Delete active casefile",
            children: /* @__PURE__ */ d.jsx(ph, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "studio-topbar-right", children: [
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--icon",
            disabled: !it.canUndo,
            onClick: I,
            title: "Undo (Ctrl+Z)",
            "aria-label": "Undo",
            children: /* @__PURE__ */ d.jsx(Cg, { size: 14 })
          }
        ),
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--icon",
            disabled: !it.canRedo,
            onClick: ht,
            title: "Redo (Ctrl+Y)",
            "aria-label": "Redo",
            children: /* @__PURE__ */ d.jsx(hg, { size: 14 })
          }
        ),
        /* @__PURE__ */ d.jsx("span", { className: "studio-divider", "aria-hidden": "true" }),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: `studio-btn ${y ? "studio-btn--dirty" : "studio-btn--accent-soft"}`,
            disabled: A,
            onClick: () => void x(),
            title: "Save to GM Vault (Ctrl+S)",
            children: [
              /* @__PURE__ */ d.jsx(yg, { size: 14 }),
              A ? "Saving…" : y ? "Save *" : "Save"
            ]
          }
        ),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            "aria-pressed": F,
            className: `studio-btn studio-btn--live-toggle ${F ? "is-active" : ""}`,
            onClick: () => nt((G) => !G),
            title: F ? "Return to Editor" : "Open Live Broadcast Controls",
            children: [
              /* @__PURE__ */ d.jsx(Pr, { size: 14 }),
              "Live"
            ]
          }
        ),
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--icon",
            onClick: () => {
              var G;
              return (G = J.current) == null ? void 0 : G.click();
            },
            title: "Import .casefile.json",
            "aria-label": "Import JSON",
            children: /* @__PURE__ */ d.jsx(Ag, { size: 14 })
          }
        ),
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn--icon",
            onClick: Y,
            title: "Export .casefile.json",
            "aria-label": "Export JSON",
            children: /* @__PURE__ */ d.jsx($y, { size: 14 })
          }
        ),
        /* @__PURE__ */ d.jsx(
          "input",
          {
            ref: J,
            type: "file",
            accept: ".json,.casefile.json,application/json",
            style: { display: "none" },
            onChange: (G) => void at(G)
          }
        )
      ] })
    ] }),
    Z && /* @__PURE__ */ d.jsxs("div", { className: "studio-banner-error", role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ d.jsx("span", { children: Z }),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          type: "button",
          className: "studio-btn studio-btn--sm studio-btn--icon",
          onClick: () => ot(null),
          "aria-label": "Dismiss error",
          children: /* @__PURE__ */ d.jsx(Dn, { size: 13 })
        }
      )
    ] }),
    ct && !Z && /* @__PURE__ */ d.jsxs("div", { className: "studio-banner-info", role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ d.jsx("span", { children: ct }),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          type: "button",
          className: "studio-btn studio-btn--sm studio-btn--icon",
          onClick: () => V(null),
          "aria-label": "Dismiss notice",
          children: /* @__PURE__ */ d.jsx(Dn, { size: 13 })
        }
      )
    ] }),
    F ? /* @__PURE__ */ d.jsx("main", { className: "ta-live-page", children: /* @__PURE__ */ d.jsxs("div", { className: "ta-live-container", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "ta-live-header", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "ta-live-header-left", children: [
          /* @__PURE__ */ d.jsx("span", { className: "ta-live-header-icon", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(Pr, { size: 16 }) }),
          /* @__PURE__ */ d.jsxs("div", { className: "ta-live-header-text", children: [
            /* @__PURE__ */ d.jsx("h2", { className: "ta-live-header-title", children: "Live Broadcast" }),
            /* @__PURE__ */ d.jsxs("p", { className: "ta-live-header-subtitle", children: [
              R.metadata.caseId,
              " — ",
              R.metadata.title,
              " · ",
              Lt
            ] })
          ] })
        ] }),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: "ta-live-back-btn",
            onClick: () => nt(!1),
            children: [
              /* @__PURE__ */ d.jsx(Qy, { size: 14 }),
              "Back to Editor"
            ]
          }
        )
      ] }),
      y && /* @__PURE__ */ d.jsx("div", { className: "ta-live-dirty-banner", role: "status", children: /* @__PURE__ */ d.jsxs("span", { children: [
        "You have unsaved edits. Clicking ",
        /* @__PURE__ */ d.jsx("strong", { children: "Push" }),
        ",",
        " ",
        /* @__PURE__ */ d.jsx("strong", { children: "Declassify" }),
        ", or ",
        /* @__PURE__ */ d.jsx("strong", { children: "Re-Lock" }),
        " will save your changes to the GM vault first."
      ] }) }),
      /* @__PURE__ */ d.jsx(
        g1,
        {
          broadcastAllLabel: "Push Casefile to All Players",
          broadcastSelectedLabel: y1,
          closeAllLabel: "Close Terminal for All Players",
          broadcastIcon: "send",
          initialMode: mt.mode,
          initialSelectedUserIds: mt.userIds,
          onBroadcast: st,
          onCloseAll: ut,
          onSelectionChange: k
        }
      ),
      /* @__PURE__ */ d.jsxs("section", { className: "ta-live-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "studio-live-secondary-header", children: [
          /* @__PURE__ */ d.jsxs("div", { className: "studio-live-secondary-title-wrap", children: [
            /* @__PURE__ */ d.jsxs("h3", { className: "ta-live-card-title", children: [
              "LIVE CLEARANCE & REDACTION SPANS (",
              It.length,
              ")"
            ] }),
            /* @__PURE__ */ d.jsxs(
              "span",
              {
                className: `studio-badge ${te > 0 ? "studio-badge--ok" : "studio-badge--warn"}`,
                children: [
                  te,
                  "/",
                  It.length,
                  " Open"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "studio-live-secondary-actions", children: [
            /* @__PURE__ */ d.jsxs(
              "button",
              {
                type: "button",
                className: "studio-btn studio-btn--sm studio-btn--live-soft",
                disabled: It.length === 0,
                onClick: () => void ie(),
                children: [
                  /* @__PURE__ */ d.jsx(rs, { size: 12 }),
                  "Declassify All"
                ]
              }
            ),
            /* @__PURE__ */ d.jsxs(
              "button",
              {
                type: "button",
                className: "studio-btn studio-btn--sm studio-btn--danger",
                disabled: It.length === 0,
                onClick: () => void Re(),
                children: [
                  /* @__PURE__ */ d.jsx(wn, { size: 12 }),
                  "Re-Lock All"
                ]
              }
            )
          ] })
        ] }),
        It.length === 0 ? /* @__PURE__ */ d.jsx("div", { className: "studio-muted", children: "This casefile has no locked spans. Highlight text in the editor to add redacted, password, or corrupted spans." }) : /* @__PURE__ */ d.jsx("div", { className: "studio-live-span-list", children: It.map((G) => {
          var qa;
          const et = (qa = Qt == null ? void 0 : Qt.spans) == null ? void 0 : qa[G.id], yt = (et == null ? void 0 : et.unlockedFor) === "all" || !et && !G.locked, Wt = et && Array.isArray(et.unlockedFor) ? et.unlockedFor : [], we = yt || Wt.length > 0, se = yt ? "All Players" : Wt.length > 0 ? Wt.map((aa) => _t.get(aa) ?? aa).join(", ") : "Locked", Ta = et != null && et.unlockedBy ? `Unlocked by ${et.unlockedByName ?? "Unknown"} (${et.unlockedBy})` : yt ? "Baseline unlocked" : "LOCKED";
          return /* @__PURE__ */ d.jsxs("div", { className: "studio-live-span-row", children: [
            /* @__PURE__ */ d.jsxs("div", { className: "studio-live-span-meta", children: [
              /* @__PURE__ */ d.jsxs("div", { className: "studio-live-span-badges", children: [
                /* @__PURE__ */ d.jsx("strong", { style: { color: "var(--ta-text)" }, children: G.id }),
                /* @__PURE__ */ d.jsx("span", { className: "studio-badge", children: G.type.toUpperCase() }),
                /* @__PURE__ */ d.jsx(
                  "span",
                  {
                    className: `studio-badge ${we ? "studio-badge--ok" : "studio-badge--warn"}`,
                    children: we ? `OPEN: ${se}` : "LOCKED"
                  }
                )
              ] }),
              /* @__PURE__ */ d.jsx("div", { className: "studio-muted", style: { marginTop: 3 }, children: [
                G.label,
                G.type === "password" && G.passphrase ? `Passphrase: "${G.passphrase}"` : null,
                Ta
              ].filter(Boolean).join(" • ") })
            ] }),
            /* @__PURE__ */ d.jsxs("div", { className: "studio-live-span-controls", children: [
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm studio-btn--live-soft",
                  disabled: yt,
                  onClick: () => void X(G.id),
                  children: [
                    /* @__PURE__ */ d.jsx(rs, { size: 12 }),
                    yt ? "Declassified" : Wt.length > 0 ? "Declassify More" : "Declassify"
                  ]
                }
              ),
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn--sm studio-btn--danger",
                  disabled: !we,
                  onClick: () => void tt(G.id),
                  children: [
                    /* @__PURE__ */ d.jsx(wn, { size: 12 }),
                    "Re-Lock"
                  ]
                }
              )
            ] })
          ] }, G.id);
        }) })
      ] })
    ] }) }) : /* @__PURE__ */ d.jsxs("main", { className: "studio-split", children: [
      /* @__PURE__ */ d.jsxs("section", { className: "studio-pane studio-pane--editor", children: [
        /* @__PURE__ */ d.jsxs(
          "div",
          {
            className: "studio-pane-tabs",
            role: "tablist",
            "aria-label": "Casefile Studio sidebar tabs",
            children: [
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": $ === "editor",
                  className: `studio-pane-tab ${$ === "editor" ? "is-active" : ""}`,
                  onClick: () => dt("editor"),
                  children: [
                    /* @__PURE__ */ d.jsx(tg, { size: 13 }),
                    "Editor"
                  ]
                }
              ),
              /* @__PURE__ */ d.jsxs(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": $ === "design",
                  className: `studio-pane-tab ${$ === "design" ? "is-active" : ""}`,
                  onClick: () => dt("design"),
                  children: [
                    /* @__PURE__ */ d.jsx(ug, { size: 13 }),
                    "Design"
                  ]
                }
              )
            ]
          }
        ),
        $ === "editor" ? /* @__PURE__ */ d.jsx(
          t1,
          {
            doc: R,
            onChange: j,
            onPickFile: s,
            hideThemeSelect: !0
          }
        ) : /* @__PURE__ */ d.jsx("div", { className: "studio-design-tab-card", children: /* @__PURE__ */ d.jsx(
          v1,
          {
            activeThemeId: R.metadata.theme,
            customCssVars: R.metadata.customCssVars,
            onSelectTheme: D,
            onChangeColorOverrides: B,
            onResetColorOverrides: L
          }
        ) })
      ] }),
      /* @__PURE__ */ d.jsx("section", { className: "studio-pane studio-pane--preview", children: /* @__PURE__ */ d.jsx(e1, { doc: R, showGmSim: !1 }) })
    ] })
  ] });
};
function x1(r, s) {
  const c = r.ArtifactStudioShell, o = (S, v) => r.filePicker.open({ type: S, current: v });
  class g extends c {
    constructor() {
      super({
        id: "casefile-studio-gm-studio"
      });
      gt(this, "refreshListeners", /* @__PURE__ */ new Set());
      gt(this, "subscribeRefresh", (p) => (this.refreshListeners.add(p), () => {
        this.refreshListeners.delete(p);
      }));
    }
    refresh() {
      for (const p of this.refreshListeners)
        p();
    }
    getStyles() {
      return [
        { id: "casefile-core-css", css: wy },
        { id: "casefile-studio-css", css: ky }
      ];
    }
    mountContent(p) {
      const y = Ry.createRoot(p);
      return y.render(
        Wr.createElement(b1, {
          socket: s,
          onPickFile: o,
          subscribeRefresh: this.subscribeRefresh
        })
      ), () => {
        y.unmount();
      };
    }
  }
  return gt(g, "DEFAULT_OPTIONS", {
    ...c.DEFAULT_OPTIONS ?? {},
    id: "casefile-studio-gm-studio",
    classes: ["ta-studio-window", "casefile-studio-window"],
    window: {
      title: "Casefile Studio",
      icon: "fa-solid fa-file-shield",
      resizable: !0,
      minimizable: !0
    },
    position: {
      width: 1280,
      height: 820
    }
  }), new g();
}
function S1(r, s) {
  const c = r.ArtifactPopoutShell;
  class o extends c {
    constructor() {
      super(...arguments);
      gt(this, "docs", /* @__PURE__ */ new Map());
      gt(this, "activeDocId", null);
      gt(this, "activePopoverSpanId", null);
      gt(this, "activeBufferWidget", null);
      gt(this, "justRevealedSpanId", null);
      gt(this, "passErrorMsg", null);
      gt(this, "passShake", !1);
      gt(this, "audio", new oo());
      gt(this, "playing", !1);
      gt(this, "activeLineIdx", 0);
      gt(this, "playTimer", null);
      gt(this, "revealTimer", null);
      gt(this, "passShakeTimer", null);
      // Persistent chromeless frame references so drag/ESC listeners aren't re-bound per tick
      gt(this, "frameParts", null);
      gt(this, "audioBtnEl", null);
      gt(this, "attachedWinEl", null);
      gt(this, "attachedHeaderEl", null);
    }
    hasDocs() {
      return this.docs.size > 0;
    }
    syncFromWorld() {
      var _;
      const v = (_ = game.user) == null ? void 0 : _.id;
      if (!v) return;
      const p = m1(v), y = /* @__PURE__ */ new Set();
      for (const A of p)
        y.add(A.metadata.id), this.docs.set(A.metadata.id, A);
      for (const A of Array.from(this.docs.keys()))
        y.has(A) || this.docs.delete(A);
      (!this.activeDocId || !this.docs.has(this.activeDocId)) && (this.activeDocId = p.length > 0 ? p[p.length - 1].metadata.id : null, this.activePopoverSpanId = null, this.stopPlayback());
    }
    selectDoc(v) {
      return this.docs.has(v) ? (this.activeDocId !== v && (this.activeDocId = v, this.activePopoverSpanId = null, this.stopPlayback()), !0) : !1;
    }
    upsertCasefile(v, p = !0) {
      this.docs.set(v.metadata.id, v), (p || !this.activeDocId) && (this.activeDocId = v.metadata.id, this.activePopoverSpanId = null, this.stopPlayback()), this.rendered && this.render(!0);
    }
    applyReveal(v) {
      const p = this.docs.get(v.docId);
      if (!p) return;
      this.activeDocId === v.docId && this.activePopoverSpanId === v.spanId && this.activeBufferWidget && this.activeBufferWidget.forceComplete();
      const y = Qg(
        p,
        v.spanId,
        v.text,
        v.unlockedBy,
        v.unlockedAt
      );
      this.docs.set(v.docId, y), this.activeDocId === v.docId && (this.justRevealedSpanId = v.spanId, this.passErrorMsg = null, this.activePopoverSpanId === v.spanId && (this.activePopoverSpanId = null), v.unlockedBy === "gm" ? this.audio.declassify(y.metadata.theme) : this.audio.unlocked(), this.rendered && this.render(!0), this.revealTimer !== null && clearTimeout(this.revealTimer), this.revealTimer = setTimeout(() => {
        this.revealTimer = null, this.justRevealedSpanId === v.spanId && (this.justRevealedSpanId = null);
      }, 700));
    }
    applyAttemptFailed(v) {
      if (!(this.activeDocId !== v.docId || this.activePopoverSpanId !== v.spanId)) {
        if (this.audio.error(), this.passShake = !0, v.lockoutUntil && v.lockoutUntil > Date.now()) {
          const p = Math.ceil((v.lockoutUntil - Date.now()) / 1e3);
          this.passErrorMsg = `Access denied. Locked out (${p}s).`;
        } else
          this.passErrorMsg = `Access denied (${v.remainingAttempts} attempts left).`;
        this.rendered && this.render(!0), this.passShakeTimer !== null && clearTimeout(this.passShakeTimer), this.passShakeTimer = setTimeout(() => {
          this.passShakeTimer = null, this.passShake = !1;
        }, 320);
      }
    }
    stopPlayback() {
      this.playing = !1, this.playTimer !== null && (clearTimeout(this.playTimer), this.playTimer = null);
    }
    clearUiTimers() {
      this.revealTimer !== null && (clearTimeout(this.revealTimer), this.revealTimer = null), this.passShakeTimer !== null && (clearTimeout(this.passShakeTimer), this.passShakeTimer = null);
    }
    cleanupWidget() {
      this.activeBufferWidget && (this.activeBufferWidget.destroy(), this.activeBufferWidget = null);
    }
    _onClose(v) {
      this.stopPlayback(), this.clearUiTimers(), this.cleanupWidget(), this.frameParts = null, this.audioBtnEl = null, this.attachedWinEl = null, this.attachedHeaderEl = null, typeof super._onClose == "function" && super._onClose(v);
    }
    renderSegmentsDom(v, p) {
      const y = document.createDocumentFragment();
      for (const _ of p) {
        if (_.kind === "text") {
          y.appendChild(document.createTextNode(_.text));
          continue;
        }
        const A = v.spans[_.spanId];
        if (!A) {
          y.appendChild(document.createTextNode(_.text));
          continue;
        }
        const h = A.locked, T = [
          "cs-span",
          `cs-span--${A.type}`,
          h ? "cs-span--locked" : "cs-span--unlocked",
          this.justRevealedSpanId === A.id ? "cs-span--just-revealed" : ""
        ].filter(Boolean).join(" ");
        if (h) {
          const q = document.createElement("button");
          q.type = "button", q.className = T, q.textContent = ro(_.text, A.type);
          const F = A.type === "redacted" ? `Redacted (${A.label || "GM Declassify required"})` : A.type === "password" ? "Password locked — click to enter passphrase" : "Corrupted sector — click to run Buffer Sync";
          q.title = F, q.setAttribute("aria-label", F), q.addEventListener("click", () => this.onSpanClick(A)), y.appendChild(q);
        } else {
          const q = document.createElement("span");
          q.className = T, q.textContent = _.text, y.appendChild(q);
        }
      }
      return y;
    }
    onSpanClick(v) {
      v.locked && (this.audio.tick(), v.type !== "redacted" && (this.activePopoverSpanId = v.id, this.passErrorMsg = null, this.render(!0)));
    }
    async _renderHTML() {
      var mt;
      this.cleanupWidget();
      const v = Array.from(this.docs.values()), p = (this.activeDocId ? this.docs.get(this.activeDocId) : null) ?? v[v.length - 1] ?? null, y = document.createElement("div");
      if (y.className = "cs-player-body", !p) {
        const W = document.createElement("div");
        return W.className = "cs-player-empty", W.textContent = "No classified casefiles assigned to your clearance yet.", y.appendChild(W), y;
      }
      if (y.setAttribute(
        "data-artifact-theme",
        kn(p.metadata.theme)
      ), v.length > 1) {
        const W = document.createElement("div");
        W.className = "cs-player-switcher";
        for (const Z of v) {
          const ot = document.createElement("button");
          ot.type = "button", ot.className = Z.metadata.id === p.metadata.id ? "cs-player-tab is-active" : "cs-player-tab", ot.textContent = `${Z.metadata.caseId}: ${Z.metadata.title}`, ot.addEventListener("click", () => {
            this.activeDocId = Z.metadata.id, this.activePopoverSpanId = null, this.stopPlayback(), this.render(!0);
          }), W.appendChild(ot);
        }
        y.appendChild(W);
      }
      const _ = document.createElement("div");
      _.className = "cs-doc";
      const A = document.createElement("div");
      A.className = "cs-doc-header";
      const h = document.createElement("div");
      h.className = "cs-doc-meta-left";
      const T = document.createElement("div");
      T.className = "cs-doc-caseid", T.textContent = `${p.metadata.caseId} // ${p.documentType.toUpperCase()}`;
      const q = document.createElement("h2");
      q.className = "cs-doc-title", q.textContent = p.metadata.title;
      const F = document.createElement("div");
      F.className = "cs-doc-byline", F.textContent = `${p.metadata.author} • ${p.metadata.timestamp}`, h.append(T, q, F);
      const nt = document.createElement("span");
      nt.className = "cs-classification-stamp", nt.textContent = p.metadata.classificationLevel, A.append(h, nt), _.appendChild(A);
      const $ = p.blocks.filter(
        (W) => W.type === "transcript-line"
      );
      if ($.length > 0) {
        const W = document.createElement("div");
        W.className = "cs-transcript-controls";
        const Z = document.createElement("button");
        Z.type = "button", Z.className = "cs-transcript-play-btn", Z.textContent = this.playing ? "⏸ PAUSE TRANSCRIPT" : "▶ PLAY TRANSCRIPT", Z.addEventListener("click", () => {
          this.playing ? (this.stopPlayback(), this.render(!0)) : (this.activeLineIdx >= $.length - 1 && (this.activeLineIdx = 0), this.playing = !0, this.scheduleNextTranscriptLine($), this.render(!0));
        });
        const ot = document.createElement("span");
        ot.textContent = `${((mt = $[this.activeLineIdx]) == null ? void 0 : mt.timestamp) ?? "00:00"} (${this.activeLineIdx + 1}/${$.length})`, W.append(Z, ot), _.appendChild(W);
      }
      for (const W of p.blocks)
        if (W.type === "heading") {
          const Z = document.createElement("div");
          Z.className = `cs-block-heading cs-block-heading--${W.level}`, Z.textContent = W.text, _.appendChild(Z);
        } else if (W.type === "paragraph") {
          const Z = document.createElement("p");
          Z.className = "cs-block-paragraph", Z.appendChild(this.renderSegmentsDom(p, W.segments)), _.appendChild(Z);
        } else if (W.type === "kv-grid") {
          const Z = document.createElement("div");
          Z.className = "cs-kv-grid";
          for (const ot of W.entries) {
            const ct = document.createElement("div");
            ct.className = "cs-kv-item";
            const V = document.createElement("span");
            V.className = "cs-kv-key", V.textContent = ot.key;
            const J = document.createElement("span");
            J.appendChild(this.renderSegmentsDom(p, ot.value)), ct.append(V, J), Z.appendChild(ct);
          }
          _.appendChild(Z);
        } else if (W.type === "transcript-line") {
          const Z = $.findIndex((_t) => _t.id === W.id), ot = this.playing && Z === this.activeLineIdx, ct = document.createElement("div");
          ct.className = ot ? "cs-transcript-line is-active" : "cs-transcript-line", ct.dataset.lineIdx = String(Z);
          const V = document.createElement("div");
          V.className = "cs-transcript-ts", V.textContent = W.timestamp;
          const J = document.createElement("div"), it = document.createElement("div");
          it.className = "cs-transcript-speaker", it.textContent = W.speaker;
          const R = document.createElement("div");
          R.appendChild(this.renderSegmentsDom(p, W.segments));
          const ft = document.createElement("div");
          ft.className = "cs-waveform", W.barHeights.forEach((_t, Ot) => {
            const Bt = document.createElement("span");
            Bt.className = "cs-waveform-bar", Bt.style.height = `${Math.round(_t * 100)}%`, Bt.style.setProperty("--bar-idx", String(Ot)), ft.appendChild(Bt);
          }), J.append(it, R, ft), ct.append(V, J), _.appendChild(ct);
        }
      const dt = this.activePopoverSpanId ? p.spans[this.activePopoverSpanId] : null;
      if (dt && dt.locked && dt.type === "password") {
        const W = document.createElement("div");
        W.className = "cs-player-popover-wrap", W.setAttribute("data-ta-esc-trap", "true");
        const Z = document.createElement("form");
        Z.className = this.passShake ? "cs-pass-popover cs-shake" : "cs-pass-popover";
        const ot = document.createElement("div");
        ot.className = "cs-bsync-header";
        const ct = document.createElement("span");
        ct.className = "cs-bsync-title", ct.textContent = "PASSPHRASE REQUIRED";
        const V = document.createElement("button");
        if (V.type = "button", V.className = "cs-bsync-icon-btn", V.textContent = "×", V.setAttribute("aria-label", "Close passphrase prompt"), V.addEventListener("click", () => {
          this.activePopoverSpanId = null, this.render(!0);
        }), ot.append(ct, V), Z.appendChild(ot), dt.passphraseHint) {
          const ft = document.createElement("div");
          ft.className = "cs-pass-popover-hint", ft.textContent = `Hint: ${dt.passphraseHint}`, Z.appendChild(ft);
        }
        const J = document.createElement("div");
        J.className = "cs-pass-popover-row";
        const it = document.createElement("input");
        it.className = "cs-pass-input", it.type = "text", it.placeholder = "Enter keyword...";
        const R = document.createElement("button");
        if (R.type = "submit", R.className = "cs-pass-submit", R.textContent = "UNLOCK", J.append(it, R), Z.appendChild(J), this.passErrorMsg) {
          const ft = document.createElement("div");
          ft.className = "cs-pass-error", ft.setAttribute("role", "status"), ft.setAttribute("aria-live", "polite"), ft.textContent = this.passErrorMsg, Z.appendChild(ft);
        }
        Z.addEventListener("submit", (ft) => {
          ft.preventDefault(), s.playerAttemptPassphrase(
            p.metadata.id,
            dt.id,
            it.value
          );
        }), W.appendChild(Z), _.appendChild(W);
      } else if (dt && dt.locked && dt.type === "corrupted" && dt.corruption) {
        const W = document.createElement("div");
        W.className = "cs-player-popover-wrap", W.setAttribute("data-ta-esc-trap", "true");
        const Z = new Th({
          config: dt.corruption,
          audio: this.audio,
          title: dt.label || "BUFFER SYNC",
          onComplete: (ot) => {
            ot.forced || s.playerCompleteDecrypt(
              p.metadata.id,
              dt.id,
              ot.attemptIndex,
              ot.pickedIndices
            );
          },
          onClose: () => {
            this.activePopoverSpanId = null, this.render(!0);
          }
        });
        this.activeBufferWidget = Z, Z.mount(W), _.appendChild(W);
      }
      return y.appendChild(_), y;
    }
    scheduleNextTranscriptLine(v) {
      if (this.playTimer !== null && clearTimeout(this.playTimer), !this.playing || v.length === 0) return;
      const p = v[this.activeLineIdx], y = v[this.activeLineIdx + 1];
      if (!p) {
        this.stopPlayback();
        return;
      }
      const _ = bh(
        Rn(p.segments),
        p.timestamp,
        y == null ? void 0 : y.timestamp
      );
      this.playTimer = setTimeout(() => {
        this.playing && (this.activeLineIdx + 1 < v.length ? (this.activeLineIdx += 1, this.scheduleNextTranscriptLine(v)) : this.stopPlayback(), this.rendered && this.render(!0));
      }, _);
    }
    syncAudioControlButton() {
      if (!this.audioBtnEl) return;
      const v = this.audioBtnEl.querySelector("i"), p = this.audioBtnEl.querySelector("span");
      v && (v.className = this.audio.muted ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high"), p && (p.textContent = this.audio.muted ? "Muted" : "Audio");
    }
    _replaceHTML(v, p) {
      const y = (this.activeDocId ? this.docs.get(this.activeDocId) : null) ?? Array.from(this.docs.values())[0] ?? null, _ = kn(
        (y == null ? void 0 : y.metadata.theme) ?? "cyber-crt"
      );
      this.setChromeless(this.element, !0), this.applyTheme(
        this.element,
        _,
        (y == null ? void 0 : y.metadata.customCssVars) ?? null
      );
      const A = (y == null ? void 0 : y.metadata.title) ?? "Casefile Evidence Terminal";
      if (this.frameParts && p.contains(this.frameParts.frame))
        this.frameParts.titleEl && (this.frameParts.titleEl.textContent = A), this.syncAudioControlButton(), this.frameParts.bodyEl.replaceChildren(v);
      else {
        const T = this.buildChromelessFrame({
          title: A,
          showTitle: !0,
          controls: [
            {
              label: this.audio.muted ? "Muted" : "Audio",
              icon: this.audio.muted ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high",
              title: "Toggle Web Audio cues",
              onClick: () => {
                this.audio.toggleMute(), this.syncAudioControlButton();
              }
            }
          ],
          body: v,
          onClose: () => {
            this.close();
          }
        });
        this.frameParts = T, this.audioBtnEl = T.controlsEl.querySelector(
          ".artifact-chromeless-btn:not(.artifact-chromeless-btn--close)"
        ), p.replaceChildren(T.frame);
      }
      const h = this.frameParts.header;
      if ((this.attachedWinEl !== this.element || this.attachedHeaderEl !== h) && (this.attachedWinEl = this.element ?? null, this.attachedHeaderEl = h, this.attachChromelessInteractions(this.element, h, {
        enableEsc: !0,
        onClose: () => {
          this.close();
        }
      })), this.playing) {
        const T = p.querySelector(
          `.cs-transcript-line[data-line-idx="${this.activeLineIdx}"]`
        );
        T == null || T.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }
  return gt(o, "DEFAULT_OPTIONS", {
    ...c.DEFAULT_OPTIONS ?? {},
    id: "casefile-studio-player-terminal",
    classes: ["artifact-popout-shell", "casefile-player-shell"],
    window: {
      title: "Casefile Evidence Terminal",
      resizable: !0
    },
    position: {
      width: 720,
      height: 640
    }
  }), new o();
}
class E1 {
  constructor(s, c) {
    gt(this, "lib");
    gt(this, "callbacks");
    gt(this, "unsubscribers", []);
    // Active GM in-memory attempt tracking for passphrase rate limiting
    gt(this, "attemptCounts", /* @__PURE__ */ new Map());
    gt(this, "lockouts", /* @__PURE__ */ new Map());
    // Serializes authoritative GM state mutations to prevent lost-update races
    gt(this, "mutationQueue", Promise.resolve());
    this.lib = s, this.callbacks = c;
  }
  enqueueMutation(s) {
    const c = this.mutationQueue.then(s, s);
    return this.mutationQueue = c.then(
      () => {
      },
      () => {
      }
    ), c;
  }
  init() {
    this.lib.socket.initSocket(), this.unsubscribers.push(
      this.lib.socket.registerHandler(zt, "pushCasefile", (s) => {
        const c = s;
        c != null && c.doc && this.callbacks.onCasefilePushed(c.doc, !!c.openTerminal);
      }),
      this.lib.socket.registerHandler(zt, "revealSecret", (s) => {
        const c = s;
        !(c != null && c.docId) || !(c != null && c.spanId) || this.callbacks.onSecretRevealed(c);
      }),
      this.lib.socket.registerHandler(zt, "attemptResult", (s) => {
        const c = s;
        !(c != null && c.docId) || !(c != null && c.spanId) || this.callbacks.onAttemptFailed(c);
      }),
      this.lib.socket.registerHandler(zt, "updateState", () => {
        this.callbacks.onStateUpdated();
      }),
      this.lib.socket.registerHandler(zt, "closeTerminal", () => {
        this.callbacks.onTerminalClosed();
      }),
      this.lib.socket.registerHandler(zt, "attemptPassphrase", (s, c) => {
        this.handleGmAttemptPassphrase(s, c);
      }),
      this.lib.socket.registerHandler(zt, "completeDecrypt", (s, c) => {
        this.handleGmCompleteDecrypt(s, c);
      })
    );
  }
  destroy() {
    for (const s of this.unsubscribers) s();
    this.unsubscribers.length = 0;
  }
  /**
   * Emits silent per-user redacted projections to already-assigned players
   * (without popping open their terminal if closed).
   */
  emitSilentSyncToAssignedPlayers(s, c) {
    var S;
    if (!(c != null && c.pushedAt)) return;
    const o = c.pushedTo === "all" ? hl() : hl().filter((v) => c.pushedTo.includes(v.id));
    for (const v of o) {
      const p = us(s, c, v.id);
      this.lib.socket.emit(
        zt,
        "pushCasefile",
        { doc: p, openTerminal: !1 },
        { includeSelf: !1, targetUserIds: [v.id] }
      );
    }
    const g = (S = game.user) == null ? void 0 : S.id;
    if (g) {
      const v = us(s, c, g);
      this.callbacks.onCasefilePushed(v, !1);
    }
  }
  /**
   * GM action: saves edited authoritative casefiles, persists redacted public docs,
   * silently updates any already-pushed players, and broadcasts state refresh.
   */
  async gmSaveCasefiles(s) {
    return this.enqueueMutation(async () => {
      if (!be()) return;
      const c = structuredClone(Se()), o = new Set(s.map((g) => g.metadata.id));
      for (const g of Object.keys(c))
        o.has(g) || delete c[g];
      await Ll(s, c);
      for (const g of s)
        this.emitSilentSyncToAssignedPlayers(g, c[g.metadata.id]);
      this.lib.socket.emit(zt, "updateState", {}, { includeSelf: !0 });
    });
  }
  /**
   * GM action: pushes a casefile to all players or specific targetUserIds,
   * projecting per-user clearances so no locked plaintext leaks.
   */
  async gmPushCasefile(s, c) {
    return this.enqueueMutation(async () => {
      var h;
      if (!be()) return;
      const o = Ea(), g = o.find((T) => T.metadata.id === s);
      if (!g) return;
      const S = structuredClone(Se()), v = S[s] ?? {
        docId: s,
        pushedTo: [],
        pushedAt: null,
        spans: {}
      }, p = !c || c.length === 0 || v.pushedTo === "all" ? "all" : Array.from(/* @__PURE__ */ new Set([...v.pushedTo, ...c])), y = {
        ...v,
        pushedTo: p,
        pushedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      S[s] = y, await Ll(o, S);
      const _ = c && c.length > 0 ? hl().filter((T) => c.includes(T.id)) : hl();
      for (const T of _) {
        const q = us(g, y, T.id);
        this.lib.socket.emit(
          zt,
          "pushCasefile",
          { doc: q, openTerminal: !0 },
          { includeSelf: !1, targetUserIds: [T.id] }
        );
      }
      const A = (h = game.user) == null ? void 0 : h.id;
      if (A) {
        const T = us(g, y, A);
        this.callbacks.onCasefilePushed(T, !0);
      }
      this.lib.socket.emit(zt, "updateState", { docId: s }, { includeSelf: !0 });
    });
  }
  /**
   * GM action: closes the Player Evidence Terminal on all connected clients including the GM.
   */
  gmCloseTerminal() {
    be() && this.lib.socket.emit(zt, "closeTerminal", {}, { includeSelf: !0 });
  }
  /**
   * GM action: declassifies a single span for all players or specific targetUserIds.
   */
  async gmDeclassifySpan(s, c, o) {
    return this.enqueueMutation(async () => {
      var F, nt, $, dt;
      if (!be()) return;
      const g = Ea(), S = g.find((mt) => mt.metadata.id === s);
      if (!S || !S.spans[c]) return;
      const v = nh(S, c) ?? "", p = (/* @__PURE__ */ new Date()).toISOString(), y = structuredClone(Se()), _ = y[s] ?? {
        docId: s,
        pushedTo: o && o.length > 0 ? [...o] : "all",
        pushedAt: p,
        spans: {}
      }, A = _.spans[c], h = !o || o.length === 0 || (A == null ? void 0 : A.unlockedFor) === "all" ? "all" : Array.from(/* @__PURE__ */ new Set([...(A == null ? void 0 : A.unlockedFor) ?? [], ...o]));
      _.spans[c] = {
        unlockedFor: h,
        unlockedBy: "gm",
        unlockedAt: p,
        unlockedByUserId: ((F = game.user) == null ? void 0 : F.id) ?? null,
        unlockedByName: ((nt = game.user) == null ? void 0 : nt.name) ?? "GM"
      }, y[s] = _, await Ll(g, y);
      const T = {
        docId: s,
        spanId: c,
        text: v,
        unlockedBy: "gm",
        unlockedAt: p,
        unlockedByUserId: (($ = game.user) == null ? void 0 : $.id) ?? null,
        unlockedByName: ((dt = game.user) == null ? void 0 : dt.name) ?? "GM"
      }, q = o && o.length > 0 ? Array.from(/* @__PURE__ */ new Set([...o, ...game.user ? [game.user.id] : []])) : null;
      this.lib.socket.emit(zt, "revealSecret", T, {
        includeSelf: !0,
        targetUserIds: q
      }), this.lib.socket.emit(zt, "updateState", { docId: s }, { includeSelf: !0 });
    });
  }
  /**
   * GM action: declassifies all spans in a casefile in a single batched DB save
   * and a single state update broadcast.
   */
  async gmDeclassifyAll(s, c) {
    return this.enqueueMutation(async () => {
      var _, A;
      if (!be()) return;
      const o = Ea(), g = o.find((h) => h.metadata.id === s);
      if (!g) return;
      const S = Object.keys(g.spans);
      if (S.length === 0) return;
      const v = (/* @__PURE__ */ new Date()).toISOString(), p = structuredClone(Se()), y = p[s] ?? {
        docId: s,
        pushedTo: c && c.length > 0 ? [...c] : "all",
        pushedAt: v,
        spans: {}
      };
      for (const h of S) {
        const T = y.spans[h], q = !c || c.length === 0 || (T == null ? void 0 : T.unlockedFor) === "all" ? "all" : Array.from(/* @__PURE__ */ new Set([...(T == null ? void 0 : T.unlockedFor) ?? [], ...c]));
        y.spans[h] = {
          unlockedFor: q,
          unlockedBy: "gm",
          unlockedAt: v,
          unlockedByUserId: ((_ = game.user) == null ? void 0 : _.id) ?? null,
          unlockedByName: ((A = game.user) == null ? void 0 : A.name) ?? "GM"
        };
      }
      p[s] = y, await Ll(o, p), this.emitSilentSyncToAssignedPlayers(g, y), this.lib.socket.emit(zt, "updateState", { docId: s }, { includeSelf: !0 });
    });
  }
  /**
   * GM action: re-locks a single span (revoking runtime clearance for all or targeted players)
   * and silently re-projects the redacted document to assigned players.
   */
  async gmRelockSpan(s, c, o = null) {
    return this.enqueueMutation(async () => {
      var _;
      if (!be()) return;
      const g = Ea(), S = g.findIndex((A) => A.metadata.id === s);
      if (S < 0) return;
      const v = g[S];
      if (!v.spans[c]) return;
      const p = structuredClone(Se()), y = p[s];
      if ((_ = y == null ? void 0 : y.spans) != null && _[c])
        if (!o || o.length === 0)
          delete y.spans[c];
        else {
          const A = y.spans[c], h = hl().map((q) => q.id), T = new Set(
            A.unlockedFor === "all" ? h : A.unlockedFor
          );
          for (const q of o) T.delete(q);
          T.size === 0 ? delete y.spans[c] : y.spans[c] = {
            ...A,
            unlockedFor: Array.from(T)
          };
        }
      v.spans[c].locked || (g[S] = {
        ...v,
        spans: {
          ...v.spans,
          [c]: {
            ...v.spans[c],
            locked: !0,
            unlockedBy: null,
            unlockedAt: null
          }
        }
      }), await Ll(g, p), this.emitSilentSyncToAssignedPlayers(g[S], p[s]), this.lib.socket.emit(zt, "updateState", { docId: s }, { includeSelf: !0 });
    });
  }
  /**
   * GM action: re-locks all spans in a casefile in a single batched DB save
   * and a single state update broadcast.
   */
  async gmRelockAll(s, c = null) {
    return this.enqueueMutation(async () => {
      var h;
      if (!be()) return;
      const o = Ea(), g = o.findIndex((T) => T.metadata.id === s);
      if (g < 0) return;
      const S = o[g], v = Object.keys(S.spans);
      if (v.length === 0) return;
      const p = structuredClone(Se()), y = p[s], _ = hl().map((T) => T.id);
      let A = null;
      for (const T of v) {
        if ((h = y == null ? void 0 : y.spans) != null && h[T])
          if (!c || c.length === 0)
            delete y.spans[T];
          else {
            const q = y.spans[T], F = new Set(
              q.unlockedFor === "all" ? _ : q.unlockedFor
            );
            for (const nt of c) F.delete(nt);
            F.size === 0 ? delete y.spans[T] : y.spans[T] = {
              ...q,
              unlockedFor: Array.from(F)
            };
          }
        S.spans[T].locked || (A || (A = { ...S.spans }), A[T] = {
          ...S.spans[T],
          locked: !0,
          unlockedBy: null,
          unlockedAt: null
        });
      }
      A && (o[g] = { ...S, spans: A }), await Ll(o, p), this.emitSilentSyncToAssignedPlayers(o[g], p[s]), this.lib.socket.emit(zt, "updateState", { docId: s }, { includeSelf: !0 });
    });
  }
  /** Player action: sends passphrase guess to Active GM for verification. */
  playerAttemptPassphrase(s, c, o) {
    var S, v, p;
    if (!fh()) {
      (S = ui.notifications) == null || S.warn("An Active GM must be connected to verify passphrases.");
      return;
    }
    const g = (p = (v = game.users) == null ? void 0 : v.activeGM) == null ? void 0 : p.id;
    this.lib.socket.emit(
      zt,
      "attemptPassphrase",
      { docId: s, spanId: c, guess: o },
      { includeSelf: be(), targetUserIds: g ? [g] : null }
    );
  }
  /** Player action: sends completed Buffer Sync indices to Active GM for verification. */
  playerCompleteDecrypt(s, c, o, g) {
    var v, p, y;
    if (!fh()) {
      (v = ui.notifications) == null || v.warn("An Active GM must be connected to verify decryption.");
      return;
    }
    const S = (y = (p = game.users) == null ? void 0 : p.activeGM) == null ? void 0 : y.id;
    this.lib.socket.emit(
      zt,
      "completeDecrypt",
      { docId: s, spanId: c, attemptIndex: o, pickedIndices: g },
      { includeSelf: be(), targetUserIds: S ? [S] : null }
    );
  }
  async handleGmAttemptPassphrase(s, c) {
    var F;
    if (!be() || !c.senderUserId) return;
    const g = Ea().find((nt) => nt.metadata.id === s.docId), S = g == null ? void 0 : g.spans[s.spanId];
    if (!g || !S || S.type !== "password") return;
    const v = c.senderUserId === ((F = game.user) == null ? void 0 : F.id), p = `${c.senderUserId}:${s.docId}:${s.spanId}`, y = Date.now(), _ = this.lockouts.get(p) ?? 0;
    if (y < _) {
      this.lib.socket.emit(
        zt,
        "attemptResult",
        {
          docId: s.docId,
          spanId: s.spanId,
          ok: !1,
          remainingAttempts: 0,
          lockoutUntil: _
        },
        { includeSelf: v, targetUserIds: [c.senderUserId] }
      );
      return;
    }
    if (yh(s.guess, S.passphraseHash, S.passphrase)) {
      this.attemptCounts.delete(p), this.lockouts.delete(p), await this.gmRecordPlayerUnlock(g.metadata.id, s.spanId, "passphrase", c.senderUserId);
      return;
    }
    const A = S.maxAttempts ?? 3, h = (this.attemptCounts.get(p) ?? 0) + 1;
    let T = null, q = Math.max(0, A - h);
    h >= A ? (T = y + (S.cooldownMs ?? 5e3), this.lockouts.set(p, T), this.attemptCounts.set(p, 0), q = 0) : this.attemptCounts.set(p, h), this.lib.socket.emit(
      zt,
      "attemptResult",
      {
        docId: s.docId,
        spanId: s.spanId,
        ok: !1,
        remainingAttempts: q,
        lockoutUntil: T
      },
      { includeSelf: v, targetUserIds: [c.senderUserId] }
    );
  }
  async handleGmCompleteDecrypt(s, c) {
    if (!be() || !c.senderUserId) return;
    const g = Ea().find((p) => p.metadata.id === s.docId), S = g == null ? void 0 : g.spans[s.spanId];
    !g || !S || S.type !== "corrupted" || !S.corruption || !$g(
      S.corruption,
      s.attemptIndex,
      s.pickedIndices
    ) || await this.gmRecordPlayerUnlock(g.metadata.id, s.spanId, "decrypt", c.senderUserId);
  }
  /**
   * Unlocks a player-solved span party-wide among the casefile's recipients (ADR 0002).
   * Runs inside the mutation queue to prevent lost-update races.
   */
  async gmRecordPlayerUnlock(s, c, o, g) {
    return this.enqueueMutation(async () => {
      var F, nt, $, dt;
      if (!be()) return;
      const S = Ea(), v = S.find((mt) => mt.metadata.id === s);
      if (!v || !v.spans[c]) return;
      const p = structuredClone(Se()), y = (/* @__PURE__ */ new Date()).toISOString(), _ = (($ = (nt = (F = game.users) == null ? void 0 : F.get) == null ? void 0 : nt.call(F, g)) == null ? void 0 : $.name) ?? ((dt = hl().find((mt) => mt.id === g)) == null ? void 0 : dt.name) ?? "Player", A = p[v.metadata.id] ?? {
        docId: v.metadata.id,
        pushedTo: "all",
        pushedAt: y,
        spans: {}
      };
      A.spans[c] = {
        unlockedFor: "all",
        unlockedBy: o,
        unlockedAt: y,
        unlockedByUserId: g,
        unlockedByName: _
      }, p[v.metadata.id] = A, await Ll(S, p);
      const h = nh(v, c) ?? "", T = {
        docId: v.metadata.id,
        spanId: c,
        text: h,
        unlockedBy: o,
        unlockedAt: y,
        unlockedByUserId: g,
        unlockedByName: _
      }, q = A.pushedTo === "all" ? null : Array.from(/* @__PURE__ */ new Set([...A.pushedTo, ...game.user ? [game.user.id] : []]));
      this.lib.socket.emit(zt, "revealSecret", T, {
        includeSelf: !0,
        targetUserIds: q
      }), this.lib.socket.emit(zt, "updateState", { docId: v.metadata.id }, { includeSelf: !0 });
    });
  }
}
let ra = null, At = null, ss = null;
function T1() {
  const r = game.modules.get(Un);
  return !(r != null && r.active) || !r.api ? (console.error(
    `[${zt}] Required dependency "${Un}" is not active or did not expose an API.`
  ), null) : r.api;
}
function dh(r) {
  var s;
  r.rendered ? (s = r.bringToFront) == null || s.call(r) : r.render({ force: !0 });
}
Hooks.once("init", () => {
  u1();
});
Hooks.once("ready", () => {
  const r = T1();
  r && (ss = new E1(r, {
    onCasefilePushed: (s, c) => {
      var o;
      At && (At.upsertCasefile(s, c), c && (At.rendered ? (o = At.bringToFront) == null || o.call(At) : At.render(!0)));
    },
    onSecretRevealed: (s) => {
      At == null || At.applyReveal(s), ra == null || ra.refresh();
    },
    onAttemptFailed: (s) => {
      At == null || At.applyAttemptFailed(s);
    },
    onStateUpdated: () => {
      ra == null || ra.refresh();
    },
    onTerminalClosed: () => {
      At != null && At.rendered && At.close();
    }
  }), ra = x1(r, ss), At = S1(r, ss), ss.init(), r1(), r.toolbar.registerTool({
    id: zt,
    label: "Casefile Studio",
    icon: "fa-solid fa-file-shield",
    description: "Interactive evidence dossiers, audio transcripts, and redaction terminal",
    order: 40,
    gmOnly: !1,
    onClick: () => {
      var s, c, o;
      if ((s = game.user) != null && s.isGM) {
        if (!ra) return;
        dh(ra);
      } else {
        if (!At) return;
        At.syncFromWorld(), At.hasDocs() || (c = ui.notifications) == null || c.info(
          "No classified casefiles have been assigned to your clearance yet."
        ), At.rendered && ((o = At.bringToFront) == null || o.call(At)), At.render(!0);
      }
    }
  }), game.casefileStudio = {
    async openGmPanel() {
      var s, c;
      if (ra) {
        if (!((s = game.user) != null && s.isGM)) {
          (c = ui.notifications) == null || c.warn("Only a GM can open Casefile Studio.");
          return;
        }
        dh(ra);
      }
    },
    async openPlayerTerminal(s) {
      var c;
      At && (At.syncFromWorld(), s && At.selectDoc(s), At.rendered && ((c = At.bringToFront) == null || c.call(At)), At.render(!0));
    }
  });
});