var Ot = Object.defineProperty;
var Pt = (m, l, e) => l in m ? Ot(m, l, { enumerable: !0, configurable: !0, writable: !0, value: e }) : m[l] = e;
var x = (m, l, e) => Pt(m, typeof l != "symbol" ? l + "" : l, e);
import ct, { useState as V, useCallback as Y, forwardRef as _t, useRef as De, useLayoutEffect as Ft, useEffect as Oe, useImperativeHandle as Ut } from "react";
import y from "quill";
import { default as Sn } from "quill";
import $t from "quill-delta";
import { default as An } from "quill-delta";
var Pe = { exports: {} }, he = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ot;
function zt() {
  if (ot) return he;
  ot = 1;
  var m = ct, l = Symbol.for("react.element"), e = Symbol.for("react.fragment"), t = Object.prototype.hasOwnProperty, n = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, r = { key: !0, ref: !0, __self: !0, __source: !0 };
  function o(i, c, d) {
    var f, h = {}, b = null, v = null;
    d !== void 0 && (b = "" + d), c.key !== void 0 && (b = "" + c.key), c.ref !== void 0 && (v = c.ref);
    for (f in c) t.call(c, f) && !r.hasOwnProperty(f) && (h[f] = c[f]);
    if (i && i.defaultProps) for (f in c = i.defaultProps, c) h[f] === void 0 && (h[f] = c[f]);
    return { $$typeof: l, type: i, key: b, ref: v, props: h, _owner: n.current };
  }
  return he.Fragment = e, he.jsx = o, he.jsxs = o, he;
}
var fe = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lt;
function Wt() {
  return lt || (lt = 1, process.env.NODE_ENV !== "production" && function() {
    var m = ct, l = Symbol.for("react.element"), e = Symbol.for("react.portal"), t = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), i = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), d = Symbol.for("react.suspense"), f = Symbol.for("react.suspense_list"), h = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), v = Symbol.for("react.offscreen"), A = Symbol.iterator, I = "@@iterator";
    function q(s) {
      if (s === null || typeof s != "object")
        return null;
      var u = A && s[A] || s[I];
      return typeof u == "function" ? u : null;
    }
    var _ = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function L(s) {
      {
        for (var u = arguments.length, g = new Array(u > 1 ? u - 1 : 0), C = 1; C < u; C++)
          g[C - 1] = arguments[C];
        T("error", s, g);
      }
    }
    function T(s, u, g) {
      {
        var C = _.ReactDebugCurrentFrame, N = C.getStackAddendum();
        N !== "" && (u += "%s", g = g.concat([N]));
        var M = g.map(function(k) {
          return String(k);
        });
        M.unshift("Warning: " + u), Function.prototype.apply.call(console[s], console, M);
      }
    }
    var H = !1, te = !1, Q = !1, ue = !1, ne = !1, X;
    X = Symbol.for("react.module.reference");
    function Ne(s) {
      return !!(typeof s == "string" || typeof s == "function" || s === t || s === r || ne || s === n || s === d || s === f || ue || s === v || H || te || Q || typeof s == "object" && s !== null && (s.$$typeof === b || s.$$typeof === h || s.$$typeof === o || s.$$typeof === i || s.$$typeof === c || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      s.$$typeof === X || s.getModuleId !== void 0));
    }
    function ge(s, u, g) {
      var C = s.displayName;
      if (C)
        return C;
      var N = u.displayName || u.name || "";
      return N !== "" ? g + "(" + N + ")" : g;
    }
    function Me(s) {
      return s.displayName || "Context";
    }
    function G(s) {
      if (s == null)
        return null;
      if (typeof s.tag == "number" && L("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof s == "function")
        return s.displayName || s.name || null;
      if (typeof s == "string")
        return s;
      switch (s) {
        case t:
          return "Fragment";
        case e:
          return "Portal";
        case r:
          return "Profiler";
        case n:
          return "StrictMode";
        case d:
          return "Suspense";
        case f:
          return "SuspenseList";
      }
      if (typeof s == "object")
        switch (s.$$typeof) {
          case i:
            var u = s;
            return Me(u) + ".Consumer";
          case o:
            var g = s;
            return Me(g._context) + ".Provider";
          case c:
            return ge(s, s.render, "ForwardRef");
          case h:
            var C = s.displayName || null;
            return C !== null ? C : G(s.type) || "Memo";
          case b: {
            var N = s, M = N._payload, k = N._init;
            try {
              return G(k(M));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var P = Object.assign, K = 0, pe, be, xe, ve, we, ye, p;
    function w() {
    }
    w.__reactDisabledLog = !0;
    function D() {
      {
        if (K === 0) {
          pe = console.log, be = console.info, xe = console.warn, ve = console.error, we = console.group, ye = console.groupCollapsed, p = console.groupEnd;
          var s = {
            configurable: !0,
            enumerable: !0,
            value: w,
            writable: !0
          };
          Object.defineProperties(console, {
            info: s,
            log: s,
            warn: s,
            error: s,
            group: s,
            groupCollapsed: s,
            groupEnd: s
          });
        }
        K++;
      }
    }
    function E() {
      {
        if (K--, K === 0) {
          var s = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: P({}, s, {
              value: pe
            }),
            info: P({}, s, {
              value: be
            }),
            warn: P({}, s, {
              value: xe
            }),
            error: P({}, s, {
              value: ve
            }),
            group: P({}, s, {
              value: we
            }),
            groupCollapsed: P({}, s, {
              value: ye
            }),
            groupEnd: P({}, s, {
              value: p
            })
          });
        }
        K < 0 && L("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var R = _.ReactCurrentDispatcher, j;
    function U(s, u, g) {
      {
        if (j === void 0)
          try {
            throw Error();
          } catch (N) {
            var C = N.stack.trim().match(/\n( *(at )?)/);
            j = C && C[1] || "";
          }
        return `
` + j + s;
      }
    }
    var $ = !1, Ce;
    {
      var mt = typeof WeakMap == "function" ? WeakMap : Map;
      Ce = new mt();
    }
    function He(s, u) {
      if (!s || $)
        return "";
      {
        var g = Ce.get(s);
        if (g !== void 0)
          return g;
      }
      var C;
      $ = !0;
      var N = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var M;
      M = R.current, R.current = null, D();
      try {
        if (u) {
          var k = function() {
            throw Error();
          };
          if (Object.defineProperty(k.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(k, []);
            } catch (J) {
              C = J;
            }
            Reflect.construct(s, [], k);
          } else {
            try {
              k.call();
            } catch (J) {
              C = J;
            }
            s.call(k.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (J) {
            C = J;
          }
          s();
        }
      } catch (J) {
        if (J && C && typeof J.stack == "string") {
          for (var S = J.stack.split(`
`), F = C.stack.split(`
`), B = S.length - 1, O = F.length - 1; B >= 1 && O >= 0 && S[B] !== F[O]; )
            O--;
          for (; B >= 1 && O >= 0; B--, O--)
            if (S[B] !== F[O]) {
              if (B !== 1 || O !== 1)
                do
                  if (B--, O--, O < 0 || S[B] !== F[O]) {
                    var W = `
` + S[B].replace(" at new ", " at ");
                    return s.displayName && W.includes("<anonymous>") && (W = W.replace("<anonymous>", s.displayName)), typeof s == "function" && Ce.set(s, W), W;
                  }
                while (B >= 1 && O >= 0);
              break;
            }
        }
      } finally {
        $ = !1, R.current = M, E(), Error.prepareStackTrace = N;
      }
      var ce = s ? s.displayName || s.name : "", it = ce ? U(ce) : "";
      return typeof s == "function" && Ce.set(s, it), it;
    }
    function gt(s, u, g) {
      return He(s, !1);
    }
    function pt(s) {
      var u = s.prototype;
      return !!(u && u.isReactComponent);
    }
    function Te(s, u, g) {
      if (s == null)
        return "";
      if (typeof s == "function")
        return He(s, pt(s));
      if (typeof s == "string")
        return U(s);
      switch (s) {
        case d:
          return U("Suspense");
        case f:
          return U("SuspenseList");
      }
      if (typeof s == "object")
        switch (s.$$typeof) {
          case c:
            return gt(s.render);
          case h:
            return Te(s.type, u, g);
          case b: {
            var C = s, N = C._payload, M = C._init;
            try {
              return Te(M(N), u, g);
            } catch {
            }
          }
        }
      return "";
    }
    var Ee = Object.prototype.hasOwnProperty, Ye = {}, Ve = _.ReactDebugCurrentFrame;
    function Se(s) {
      if (s) {
        var u = s._owner, g = Te(s.type, s._source, u ? u.type : null);
        Ve.setExtraStackFrame(g);
      } else
        Ve.setExtraStackFrame(null);
    }
    function bt(s, u, g, C, N) {
      {
        var M = Function.call.bind(Ee);
        for (var k in s)
          if (M(s, k)) {
            var S = void 0;
            try {
              if (typeof s[k] != "function") {
                var F = Error((C || "React class") + ": " + g + " type `" + k + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof s[k] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw F.name = "Invariant Violation", F;
              }
              S = s[k](u, k, C, g, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (B) {
              S = B;
            }
            S && !(S instanceof Error) && (Se(N), L("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", C || "React class", g, k, typeof S), Se(null)), S instanceof Error && !(S.message in Ye) && (Ye[S.message] = !0, Se(N), L("Failed %s type: %s", g, S.message), Se(null));
          }
      }
    }
    var xt = Array.isArray;
    function Le(s) {
      return xt(s);
    }
    function vt(s) {
      {
        var u = typeof Symbol == "function" && Symbol.toStringTag, g = u && s[Symbol.toStringTag] || s.constructor.name || "Object";
        return g;
      }
    }
    function wt(s) {
      try {
        return Xe(s), !1;
      } catch {
        return !0;
      }
    }
    function Xe(s) {
      return "" + s;
    }
    function Ge(s) {
      if (wt(s))
        return L("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", vt(s)), Xe(s);
    }
    var Ke = _.ReactCurrentOwner, yt = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, Je, Ze;
    function Ct(s) {
      if (Ee.call(s, "ref")) {
        var u = Object.getOwnPropertyDescriptor(s, "ref").get;
        if (u && u.isReactWarning)
          return !1;
      }
      return s.ref !== void 0;
    }
    function Tt(s) {
      if (Ee.call(s, "key")) {
        var u = Object.getOwnPropertyDescriptor(s, "key").get;
        if (u && u.isReactWarning)
          return !1;
      }
      return s.key !== void 0;
    }
    function Et(s, u) {
      typeof s.ref == "string" && Ke.current;
    }
    function St(s, u) {
      {
        var g = function() {
          Je || (Je = !0, L("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", u));
        };
        g.isReactWarning = !0, Object.defineProperty(s, "key", {
          get: g,
          configurable: !0
        });
      }
    }
    function kt(s, u) {
      {
        var g = function() {
          Ze || (Ze = !0, L("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", u));
        };
        g.isReactWarning = !0, Object.defineProperty(s, "ref", {
          get: g,
          configurable: !0
        });
      }
    }
    var At = function(s, u, g, C, N, M, k) {
      var S = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: l,
        // Built-in properties that belong on the element
        type: s,
        key: u,
        ref: g,
        props: k,
        // Record the component responsible for creating this element.
        _owner: M
      };
      return S._store = {}, Object.defineProperty(S._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(S, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: C
      }), Object.defineProperty(S, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: N
      }), Object.freeze && (Object.freeze(S.props), Object.freeze(S)), S;
    };
    function Rt(s, u, g, C, N) {
      {
        var M, k = {}, S = null, F = null;
        g !== void 0 && (Ge(g), S = "" + g), Tt(u) && (Ge(u.key), S = "" + u.key), Ct(u) && (F = u.ref, Et(u, N));
        for (M in u)
          Ee.call(u, M) && !yt.hasOwnProperty(M) && (k[M] = u[M]);
        if (s && s.defaultProps) {
          var B = s.defaultProps;
          for (M in B)
            k[M] === void 0 && (k[M] = B[M]);
        }
        if (S || F) {
          var O = typeof s == "function" ? s.displayName || s.name || "Unknown" : s;
          S && St(k, O), F && kt(k, O);
        }
        return At(s, S, F, N, C, Ke.current, k);
      }
    }
    var Ie = _.ReactCurrentOwner, Qe = _.ReactDebugCurrentFrame;
    function ae(s) {
      if (s) {
        var u = s._owner, g = Te(s.type, s._source, u ? u.type : null);
        Qe.setExtraStackFrame(g);
      } else
        Qe.setExtraStackFrame(null);
    }
    var qe;
    qe = !1;
    function Be(s) {
      return typeof s == "object" && s !== null && s.$$typeof === l;
    }
    function et() {
      {
        if (Ie.current) {
          var s = G(Ie.current.type);
          if (s)
            return `

Check the render method of \`` + s + "`.";
        }
        return "";
      }
    }
    function jt(s) {
      return "";
    }
    var tt = {};
    function Nt(s) {
      {
        var u = et();
        if (!u) {
          var g = typeof s == "string" ? s : s.displayName || s.name;
          g && (u = `

Check the top-level render call using <` + g + ">.");
        }
        return u;
      }
    }
    function nt(s, u) {
      {
        if (!s._store || s._store.validated || s.key != null)
          return;
        s._store.validated = !0;
        var g = Nt(u);
        if (tt[g])
          return;
        tt[g] = !0;
        var C = "";
        s && s._owner && s._owner !== Ie.current && (C = " It was passed a child from " + G(s._owner.type) + "."), ae(s), L('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', g, C), ae(null);
      }
    }
    function st(s, u) {
      {
        if (typeof s != "object")
          return;
        if (Le(s))
          for (var g = 0; g < s.length; g++) {
            var C = s[g];
            Be(C) && nt(C, u);
          }
        else if (Be(s))
          s._store && (s._store.validated = !0);
        else if (s) {
          var N = q(s);
          if (typeof N == "function" && N !== s.entries)
            for (var M = N.call(s), k; !(k = M.next()).done; )
              Be(k.value) && nt(k.value, u);
        }
      }
    }
    function Mt(s) {
      {
        var u = s.type;
        if (u == null || typeof u == "string")
          return;
        var g;
        if (typeof u == "function")
          g = u.propTypes;
        else if (typeof u == "object" && (u.$$typeof === c || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        u.$$typeof === h))
          g = u.propTypes;
        else
          return;
        if (g) {
          var C = G(u);
          bt(g, s.props, "prop", C, s);
        } else if (u.PropTypes !== void 0 && !qe) {
          qe = !0;
          var N = G(u);
          L("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", N || "Unknown");
        }
        typeof u.getDefaultProps == "function" && !u.getDefaultProps.isReactClassApproved && L("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function Lt(s) {
      {
        for (var u = Object.keys(s.props), g = 0; g < u.length; g++) {
          var C = u[g];
          if (C !== "children" && C !== "key") {
            ae(s), L("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", C), ae(null);
            break;
          }
        }
        s.ref !== null && (ae(s), L("Invalid attribute `ref` supplied to `React.Fragment`."), ae(null));
      }
    }
    function rt(s, u, g, C, N, M) {
      {
        var k = Ne(s);
        if (!k) {
          var S = "";
          (s === void 0 || typeof s == "object" && s !== null && Object.keys(s).length === 0) && (S += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var F = jt();
          F ? S += F : S += et();
          var B;
          s === null ? B = "null" : Le(s) ? B = "array" : s !== void 0 && s.$$typeof === l ? (B = "<" + (G(s.type) || "Unknown") + " />", S = " Did you accidentally export a JSX literal instead of a component?") : B = typeof s, L("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", B, S);
        }
        var O = Rt(s, u, g, N, M);
        if (O == null)
          return O;
        if (k) {
          var W = u.children;
          if (W !== void 0)
            if (C)
              if (Le(W)) {
                for (var ce = 0; ce < W.length; ce++)
                  st(W[ce], s);
                Object.freeze && Object.freeze(W);
              } else
                L("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              st(W, s);
        }
        return s === t ? Lt(O) : Mt(O), O;
      }
    }
    function It(s, u, g) {
      return rt(s, u, g, !0);
    }
    function qt(s, u, g) {
      return rt(s, u, g, !1);
    }
    var Bt = qt, Dt = It;
    fe.Fragment = t, fe.jsx = Bt, fe.jsxs = Dt;
  }()), fe;
}
process.env.NODE_ENV === "production" ? Pe.exports = zt() : Pe.exports = Wt();
var a = Pe.exports;
const Ht = ({ isOpen: m, onClose: l, onInsert: e }) => {
  const [t, n] = V(3), [r, o] = V(3);
  return m ? /* @__PURE__ */ a.jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50", children: /* @__PURE__ */ a.jsxs("div", { className: "bg-white rounded-lg shadow-xl p-6 w-80", children: [
    /* @__PURE__ */ a.jsx("h3", { className: "text-lg font-semibold mb-4", children: "Insert Table" }),
    /* @__PURE__ */ a.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Rows" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "number",
            min: "1",
            max: "20",
            value: t,
            onChange: (i) => n(parseInt(i.target.value, 10) || 1),
            className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bank-secondary focus:border-transparent"
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Columns" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "number",
            min: "1",
            max: "10",
            value: r,
            onChange: (i) => o(parseInt(i.target.value, 10) || 1),
            className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bank-secondary focus:border-transparent"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex gap-2 mt-6", children: [
      /* @__PURE__ */ a.jsx(
        "button",
        {
          onClick: l,
          className: "flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          onClick: () => {
            e(t, r), l();
          },
          className: "flex-1 px-4 py-2 bg-bank-primary text-white rounded-lg hover:bg-bank-secondary",
          children: "Insert"
        }
      )
    ] })
  ] }) }) : null;
}, Yt = ({
  quillRef: m,
  mode: l,
  onModeChange: e,
  onInsertTable: t,
  onExportEmail: n,
  showComments: r,
  onToggleComments: o
}) => {
  const [i, c] = V(!1), d = Y((h, b) => {
    const v = m.current;
    if (!v) return;
    const A = v.getFormat();
    v.format(h, b === void 0 ? !A[h] : b);
  }, [m]), f = Y((h, b) => {
    const v = m.current;
    if (!v) return;
    const A = v.getModule("advancedTable");
    A && A.insertTable(h, b);
  }, [m]);
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs("div", { className: "banking-editor-toolbar", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("bold"),
            title: "Bold (Ctrl+B)",
            className: "font-bold",
            children: "B"
          }
        ),
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("italic"),
            title: "Italic (Ctrl+I)",
            className: "italic",
            children: "I"
          }
        ),
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("underline"),
            title: "Underline (Ctrl+U)",
            className: "underline",
            children: "U"
          }
        ),
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("strike"),
            title: "Strikethrough",
            className: "line-through",
            children: "S"
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "separator" }),
      /* @__PURE__ */ a.jsx("div", { className: "flex items-center gap-1", children: /* @__PURE__ */ a.jsxs(
        "select",
        {
          onChange: (h) => d("header", h.target.value ? parseInt(h.target.value, 10) : !1),
          className: "px-2 py-1.5 border border-gray-300 rounded text-sm",
          defaultValue: "",
          children: [
            /* @__PURE__ */ a.jsx("option", { value: "", children: "Normal" }),
            /* @__PURE__ */ a.jsx("option", { value: "1", children: "Heading 1" }),
            /* @__PURE__ */ a.jsx("option", { value: "2", children: "Heading 2" }),
            /* @__PURE__ */ a.jsx("option", { value: "3", children: "Heading 3" })
          ]
        }
      ) }),
      /* @__PURE__ */ a.jsx("div", { className: "separator" }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("list", "bullet"),
            title: "Bullet List",
            children: /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M4 12h16M4 18h16" }) })
          }
        ),
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("list", "ordered"),
            title: "Numbered List",
            children: /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M4 10h16M4 14h16M4 18h16" }) })
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "separator" }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("align", !1),
            title: "Align Left",
            children: /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M4 12h10M4 18h16" }) })
          }
        ),
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("align", "center"),
            title: "Align Center",
            children: /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M7 12h10M4 18h16" }) })
          }
        ),
        /* @__PURE__ */ a.jsx(
          "button",
          {
            onClick: () => d("align", "right"),
            title: "Align Right",
            children: /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M10 12h10M4 18h16" }) })
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "separator" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          onClick: () => c(!0),
          title: "Insert Table",
          className: "flex items-center gap-1",
          children: [
            /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M3 10h18M3 14h18M10 3v18M14 3v18M3 3h18v18H3V3z" }) }),
            /* @__PURE__ */ a.jsx("span", { className: "text-xs", children: "Table" })
          ]
        }
      ),
      /* @__PURE__ */ a.jsx("div", { className: "separator" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          onClick: () => {
            const h = prompt("Enter URL:");
            h && d("link", h);
          },
          title: "Insert Link",
          children: /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" }) })
        }
      ),
      /* @__PURE__ */ a.jsx("div", { className: "flex-1" }),
      /* @__PURE__ */ a.jsxs(
        "div",
        {
          className: `mode-toggle cursor-pointer ${l}`,
          onClick: () => e(l === "editing" ? "suggesting" : "editing"),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "w-2 h-2 rounded-full bg-current" }),
            /* @__PURE__ */ a.jsx("span", { className: "font-medium capitalize", children: l })
          ]
        }
      ),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          onClick: o,
          className: `flex items-center gap-1 px-3 py-1.5 rounded-lg border transition-colors ${r ? "bg-yellow-50 border-yellow-500 text-yellow-700" : "border-gray-300 text-gray-600 hover:bg-gray-50"}`,
          title: "Toggle Comments",
          children: [
            /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" }) }),
            /* @__PURE__ */ a.jsx("span", { className: "text-xs", children: "Comments" })
          ]
        }
      ),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          onClick: n,
          className: "export-button",
          title: "Export as Email-Ready HTML",
          children: [
            /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" }) }),
            "Export Email"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx(
      Ht,
      {
        isOpen: i,
        onClose: () => c(!1),
        onInsert: f
      }
    )
  ] });
}, Vt = ({ comment: m, isFirst: l }) => {
  const e = (t) => {
    const n = new Date(t), o = (/* @__PURE__ */ new Date()).getTime() - n.getTime();
    return o < 6e4 ? "Just now" : o < 36e5 ? `${Math.floor(o / 6e4)}m ago` : o < 864e5 ? `${Math.floor(o / 36e5)}h ago` : n.toLocaleDateString();
  };
  return /* @__PURE__ */ a.jsxs("div", { className: l ? "" : "reply-item", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
      /* @__PURE__ */ a.jsx("div", { className: "w-6 h-6 rounded-full bg-bank-primary text-white flex items-center justify-center text-xs font-medium", children: m.author.name.charAt(0).toUpperCase() }),
      /* @__PURE__ */ a.jsx("span", { className: "comment-author", children: m.author.name }),
      /* @__PURE__ */ a.jsx("span", { className: "text-xs text-gray-400", children: e(m.timestamp) })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: l ? "comment-content" : "reply-content", children: m.content })
  ] });
}, Xt = ({
  thread: m,
  isActive: l,
  currentUser: e,
  onClick: t,
  onAddComment: n,
  onResolve: r,
  onDelete: o
}) => {
  const [i, c] = V(""), [d, f] = V(!1), h = Y(() => {
    i.trim() && (n(i.trim()), c(""), f(!1));
  }, [i, n]), b = Y((v) => {
    v.key === "Enter" && !v.shiftKey && (v.preventDefault(), h());
  }, [h]);
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `comment-thread ${l ? "active" : ""}`,
      onClick: t,
      children: [
        /* @__PURE__ */ a.jsxs("div", { className: "comment-thread-text", children: [
          '"',
          m.selectedText,
          '"'
        ] }),
        m.comments.length === 0 ? /* @__PURE__ */ a.jsx("div", { className: "text-sm text-gray-400 italic", children: "No comments yet" }) : /* @__PURE__ */ a.jsx("div", { className: "space-y-3", children: m.comments.map((v, A) => /* @__PURE__ */ a.jsx(
          Vt,
          {
            comment: v,
            isFirst: A === 0
          },
          v.id
        )) }),
        l && /* @__PURE__ */ a.jsx("div", { className: "mt-3 pt-3 border-t border-gray-100", children: d || m.comments.length === 0 ? /* @__PURE__ */ a.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ a.jsx(
            "textarea",
            {
              value: i,
              onChange: (v) => c(v.target.value),
              onKeyDown: b,
              placeholder: m.comments.length === 0 ? "Add a comment..." : "Reply...",
              className: "comment-input",
              rows: 2,
              autoFocus: !0
            }
          ),
          /* @__PURE__ */ a.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                onClick: h,
                disabled: !i.trim(),
                className: "comment-submit disabled:opacity-50 disabled:cursor-not-allowed",
                children: m.comments.length === 0 ? "Comment" : "Reply"
              }
            ),
            m.comments.length > 0 && /* @__PURE__ */ a.jsx(
              "button",
              {
                onClick: () => {
                  f(!1), c("");
                },
                className: "px-4 py-1.5 text-gray-600 text-sm hover:bg-gray-100 rounded-lg",
                children: "Cancel"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ a.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              onClick: () => f(!0),
              className: "text-sm text-bank-primary hover:underline",
              children: "Reply"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              onClick: (v) => {
                v.stopPropagation(), r();
              },
              className: "text-sm text-green-600 hover:underline",
              children: "Resolve"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              onClick: (v) => {
                v.stopPropagation(), confirm("Delete this comment thread?") && o();
              },
              className: "text-sm text-red-600 hover:underline",
              children: "Delete"
            }
          )
        ] }) })
      ]
    }
  );
}, Gt = ({
  threads: m,
  activeThreadId: l,
  currentUser: e,
  onThreadClick: t,
  onAddComment: n,
  onResolveThread: r,
  onDeleteThread: o
}) => {
  const [i, c] = V("unresolved"), f = [...m.filter((h) => i === "unresolved" ? !h.resolved : i === "resolved" ? h.resolved : !0)].sort((h, b) => b.createdAt - h.createdAt);
  return /* @__PURE__ */ a.jsxs("div", { className: "comment-sidebar", children: [
    /* @__PURE__ */ a.jsx("div", { className: "comment-sidebar-header", children: /* @__PURE__ */ a.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ a.jsxs("span", { children: [
        "Comments (",
        m.filter((h) => !h.resolved).length,
        ")"
      ] }),
      /* @__PURE__ */ a.jsxs(
        "select",
        {
          value: i,
          onChange: (h) => c(h.target.value),
          className: "text-sm border border-gray-300 rounded px-2 py-1",
          children: [
            /* @__PURE__ */ a.jsx("option", { value: "unresolved", children: "Open" }),
            /* @__PURE__ */ a.jsx("option", { value: "resolved", children: "Resolved" }),
            /* @__PURE__ */ a.jsx("option", { value: "all", children: "All" })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ a.jsx("div", { className: "flex-1 overflow-y-auto", children: f.length === 0 ? /* @__PURE__ */ a.jsx("div", { className: "p-4 text-center text-gray-400 text-sm", children: i === "unresolved" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("svg", { className: "w-12 h-12 mx-auto mb-2 text-gray-300", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5, d: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" }) }),
      /* @__PURE__ */ a.jsx("p", { children: "No open comments" }),
      /* @__PURE__ */ a.jsx("p", { className: "text-xs mt-1", children: "Select text to add a comment" })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: "No comments to show" }) }) : f.map((h) => /* @__PURE__ */ a.jsx(
      Xt,
      {
        thread: h,
        isActive: h.id === l,
        currentUser: e,
        onClick: () => t(h.id),
        onAddComment: (b) => n(h.id, b),
        onResolve: () => r(h.id),
        onDelete: () => o(h.id)
      },
      h.id
    )) })
  ] });
}, Kt = y.import("blots/block"), ke = y.import("blots/container");
y.import("parchment");
function dt() {
  return `table-${Math.random().toString(36).slice(2, 8)}`;
}
function se() {
  return `row-${Math.random().toString(36).slice(2, 8)}`;
}
const de = class de extends Kt {
  constructor() {
    super(...arguments);
    x(this, "next", null);
  }
  static create(e) {
    const t = super.create();
    return typeof e == "string" ? t.setAttribute("data-row", e) : e ? (e.row && t.setAttribute("data-row", e.row), e.colspan && e.colspan > 1 && (t.setAttribute("colspan", String(e.colspan)), t.setAttribute("data-colspan", String(e.colspan))), e.rowspan && e.rowspan > 1 && (t.setAttribute("rowspan", String(e.rowspan)), t.setAttribute("data-rowspan", String(e.rowspan))), e.width && (t.style.width = e.width, t.setAttribute("data-width", e.width))) : t.setAttribute("data-row", se()), t;
  }
  static formats(e) {
    const t = {};
    return e.hasAttribute("data-row") && (t.row = e.getAttribute("data-row")), e.hasAttribute("colspan") && (t.colspan = parseInt(e.getAttribute("colspan") || "1", 10)), e.hasAttribute("rowspan") && (t.rowspan = parseInt(e.getAttribute("rowspan") || "1", 10)), e.style.width && (t.width = e.style.width), Object.keys(t).length > 0 ? t : void 0;
  }
  format(e, t) {
    e === de.blotName ? typeof t == "object" ? (t.row && this.domNode.setAttribute("data-row", t.row), t.colspan && (this.domNode.setAttribute("colspan", String(t.colspan)), this.domNode.setAttribute("data-colspan", String(t.colspan))), t.rowspan && (this.domNode.setAttribute("rowspan", String(t.rowspan)), this.domNode.setAttribute("data-rowspan", String(t.rowspan))), t.width && (this.domNode.style.width = t.width, this.domNode.setAttribute("data-width", t.width))) : typeof t == "string" && this.domNode.setAttribute("data-row", t) : super.format(e, t);
  }
  cellOffset() {
    return this.parent ? this.parent.children.indexOf(this) : -1;
  }
  row() {
    return this.parent;
  }
  rowOffset() {
    const e = this.row();
    return e ? e.rowOffset() : -1;
  }
  table() {
    const e = this.row();
    return e && e.table();
  }
  getColspan() {
    return parseInt(this.domNode.getAttribute("colspan") || "1", 10);
  }
  getRowspan() {
    return parseInt(this.domNode.getAttribute("rowspan") || "1", 10);
  }
  setColspan(e) {
    e > 1 ? (this.domNode.setAttribute("colspan", String(e)), this.domNode.setAttribute("data-colspan", String(e))) : (this.domNode.removeAttribute("colspan"), this.domNode.removeAttribute("data-colspan"));
  }
  setRowspan(e) {
    e > 1 ? (this.domNode.setAttribute("rowspan", String(e)), this.domNode.setAttribute("data-rowspan", String(e))) : (this.domNode.removeAttribute("rowspan"), this.domNode.removeAttribute("data-rowspan"));
  }
  setWidth(e) {
    this.domNode.style.width = e, this.domNode.setAttribute("data-width", e);
  }
};
x(de, "blotName", "advanced-table-cell"), x(de, "tagName", "TD"), x(de, "className", "banking-table-cell");
let z = de;
class Z extends ke {
  constructor() {
    super(...arguments);
    x(this, "children");
    x(this, "next", null);
  }
  checkMerge() {
    var t, n, r, o, i, c, d, f, h, b, v, A, I, q, _;
    if (((t = ke.prototype.checkMerge) == null ? void 0 : t.call(this)) && ((r = (n = this.next) == null ? void 0 : n.children) == null ? void 0 : r.head) != null) {
      const L = (i = (o = this.children.head) == null ? void 0 : o.formats) == null ? void 0 : i.call(o), T = (d = (c = this.children.tail) == null ? void 0 : c.formats) == null ? void 0 : d.call(c), H = (h = (f = this.next.children.head) == null ? void 0 : f.formats) == null ? void 0 : h.call(f), te = (v = (b = this.next.children.tail) == null ? void 0 : b.formats) == null ? void 0 : v.call(b);
      if (!L || !T || !H || !te) return !1;
      const Q = (A = L["advanced-table-cell"]) == null ? void 0 : A.row, ue = (I = T["advanced-table-cell"]) == null ? void 0 : I.row, ne = (q = H["advanced-table-cell"]) == null ? void 0 : q.row, X = (_ = te["advanced-table-cell"]) == null ? void 0 : _.row;
      return Q === ue && Q === ne && Q === X;
    }
    return !1;
  }
  rowOffset() {
    return this.parent ? this.parent.children.indexOf(this) : -1;
  }
  table() {
    return this.parent && this.parent.parent;
  }
  cells() {
    const e = [];
    return this.children.forEach((t) => {
      t instanceof z && e.push(t);
    }), e;
  }
}
x(Z, "blotName", "advanced-table-row"), x(Z, "tagName", "TR");
class le extends ke {
  constructor() {
    super(...arguments);
    x(this, "children");
  }
  rows() {
    const e = [];
    return this.children.forEach((t) => {
      t instanceof Z && e.push(t);
    }), e;
  }
}
x(le, "blotName", "advanced-table-body"), x(le, "tagName", "TBODY");
class oe extends ke {
  constructor() {
    super(...arguments);
    x(this, "children");
    x(this, "scroll");
  }
  static create(e) {
    const t = super.create();
    return t.setAttribute("data-table-id", (e == null ? void 0 : e.id) || dt()), t.style.width = (e == null ? void 0 : e.width) || "100%", t.style.borderCollapse = "collapse", t;
  }
  balanceCells() {
    const e = this.rows();
    if (e.length === 0) return;
    const t = e.reduce((n, r) => {
      let o = 0;
      return r.cells().forEach((i) => {
        o += i.getColspan();
      }), Math.max(o, n);
    }, 0);
    e.forEach((n) => {
      var i, c, d;
      let r = 0;
      n.cells().forEach((f) => {
        r += f.getColspan();
      });
      const o = t - r;
      for (let f = 0; f < o; f++) {
        const h = ((d = (c = (i = n.children.head) == null ? void 0 : i.domNode) == null ? void 0 : c.getAttribute) == null ? void 0 : d.call(c, "data-row")) || se(), b = this.scroll.create(z.blotName, { row: h });
        n.appendChild(b), b.optimize();
      }
    });
  }
  rows() {
    const e = this.children.head;
    return e ? e.rows ? e.rows() : [] : [];
  }
  insertColumn(e) {
    const t = this.children.head;
    t && t.rows().forEach((n) => {
      var f, h, b;
      const r = n.cells();
      let o = 0, i = null;
      for (const v of r) {
        if (o >= e) {
          i = v;
          break;
        }
        o += v.getColspan();
      }
      const c = ((b = (h = (f = n.children.head) == null ? void 0 : f.domNode) == null ? void 0 : h.getAttribute) == null ? void 0 : b.call(h, "data-row")) || se(), d = this.scroll.create(z.blotName, { row: c });
      i ? n.insertBefore(d, i) : n.appendChild(d);
    });
  }
  deleteColumn(e) {
    const t = this.children.head;
    t && t.rows().forEach((n) => {
      const r = n.cells();
      let o = 0;
      for (const i of r) {
        const c = i.getColspan();
        if (o <= e && e < o + c) {
          c > 1 ? i.setColspan(c - 1) : i.remove();
          break;
        }
        o += c;
      }
    });
  }
  insertRow(e) {
    const t = this.children.head;
    if (!t || t.children.length === 0) return;
    const n = t.rows()[e], o = (n || t.rows()[0]).cells().reduce((d, f) => d + f.getColspan(), 0), i = se(), c = this.scroll.create(Z.blotName);
    for (let d = 0; d < o; d++) {
      const f = this.scroll.create(z.blotName, { row: i });
      c.appendChild(f);
    }
    n ? t.insertBefore(c, n) : t.appendChild(c);
  }
  deleteRow(e) {
    const t = this.children.head;
    if (!t) return;
    const n = t.rows();
    e >= 0 && e < n.length && n[e].remove();
  }
  /**
   * Merge selected cells
   */
  mergeCells(e, t, n, r) {
    const o = this.rows();
    if (o.length === 0) return;
    const i = n - e + 1, c = r - t + 1;
    let d = null, f = "";
    for (let h = e; h <= n; h++) {
      const b = o[h];
      if (!b) continue;
      const v = b.cells();
      let A = 0;
      for (const I of v) {
        const q = I.getColspan();
        A >= t && A <= r && (d ? (f += " " + I.domNode.innerText, I.remove()) : d = I), A += q;
      }
    }
    d && (d.setColspan(c), d.setRowspan(i), d.domNode.setAttribute("data-merged", "true"));
  }
  /**
   * Unmerge a merged cell
   */
  unmergeCells(e, t) {
    var c, d, f;
    const n = this.rows(), r = n[e];
    if (!r) return;
    const o = r.cells();
    let i = 0;
    for (const h of o) {
      if (i === t) {
        const b = h.getColspan(), v = h.getRowspan();
        if (b > 1 || v > 1) {
          h.setColspan(1), h.setRowspan(1), h.domNode.removeAttribute("data-merged");
          const A = h.domNode.getAttribute("data-row") || se();
          for (let I = 1; I < b; I++) {
            const q = this.scroll.create(z.blotName, { row: A });
            r.insertBefore(q, h.next);
          }
          for (let I = 1; I < v; I++) {
            const q = n[e + I];
            if (q)
              for (let _ = 0; _ < b; _++) {
                const L = ((f = (d = (c = q.children.head) == null ? void 0 : c.domNode) == null ? void 0 : d.getAttribute) == null ? void 0 : f.call(d, "data-row")) || se(), T = this.scroll.create(z.blotName, { row: L }), H = q.cells();
                H[t + _] ? q.insertBefore(T, H[t + _]) : q.appendChild(T);
              }
          }
        }
        break;
      }
      i += h.getColspan();
    }
  }
  setColumnWidth(e, t) {
    this.rows().forEach((r) => {
      const o = r.cells();
      let i = 0;
      for (const c of o) {
        if (i === e) {
          c.setWidth(t);
          break;
        }
        i += c.getColspan();
      }
    });
  }
}
x(oe, "blotName", "advanced-table-container"), x(oe, "tagName", "TABLE"), x(oe, "className", "banking-advanced-table");
oe.allowedChildren = [le];
le.requiredContainer = oe;
le.allowedChildren = [Z];
Z.requiredContainer = le;
Z.allowedChildren = [z];
z.requiredContainer = Z;
function Jt(m) {
  m.register(z, !0), m.register(Z, !0), m.register(le, !0), m.register(oe, !0);
}
const Zt = y.import("core/module");
class ut extends Zt {
  constructor(e, t) {
    super(e, t);
    x(this, "quill");
    x(this, "options");
    x(this, "contextMenu", null);
    x(this, "resizeHandle", null);
    x(this, "isResizing", !1);
    x(this, "resizeStartX", 0);
    x(this, "resizeColumnIndex", -1);
    x(this, "resizeTable", null);
    x(this, "resizeStartWidth", 0);
    x(this, "selectedCells", /* @__PURE__ */ new Set());
    x(this, "tableSelection", null);
    Jt(y), this.quill = e, this.options = t, this.setupEventListeners(), this.createContextMenu(), this.listenBalanceCells();
  }
  setupEventListeners() {
    this.quill.root.addEventListener("contextmenu", this.handleContextMenu.bind(this)), document.addEventListener("click", this.closeContextMenu.bind(this)), this.quill.root.addEventListener("mousemove", this.handleMouseMove.bind(this)), this.quill.root.addEventListener("mousedown", this.handleMouseDown.bind(this)), document.addEventListener("mousemove", this.handleResizeMove.bind(this)), document.addEventListener("mouseup", this.handleResizeEnd.bind(this)), this.quill.root.addEventListener("mousedown", this.handleCellSelection.bind(this));
  }
  createContextMenu() {
    this.contextMenu = document.createElement("div"), this.contextMenu.className = "table-context-menu", this.contextMenu.style.display = "none", this.contextMenu.innerHTML = `
      <div class="table-context-menu-item" data-action="insertRowAbove">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
        </svg>
        Insert Row Above
      </div>
      <div class="table-context-menu-item" data-action="insertRowBelow">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
        Insert Row Below
      </div>
      <div class="table-context-menu-separator"></div>
      <div class="table-context-menu-item" data-action="insertColumnLeft">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Insert Column Left
      </div>
      <div class="table-context-menu-item" data-action="insertColumnRight">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
        Insert Column Right
      </div>
      <div class="table-context-menu-separator"></div>
      <div class="table-context-menu-item" data-action="mergeCells">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"/>
        </svg>
        Merge Cells
      </div>
      <div class="table-context-menu-item" data-action="unmergeCells">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16"/>
        </svg>
        Unmerge Cells
      </div>
      <div class="table-context-menu-separator"></div>
      <div class="table-context-menu-item text-red-600" data-action="deleteRow">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
        Delete Row
      </div>
      <div class="table-context-menu-item text-red-600" data-action="deleteColumn">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
        Delete Column
      </div>
      <div class="table-context-menu-item text-red-600" data-action="deleteTable">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
        Delete Table
      </div>
    `, this.contextMenu.querySelectorAll(".table-context-menu-item").forEach((e) => {
      e.addEventListener("click", (t) => {
        t.stopPropagation();
        const n = e.dataset.action;
        n && this.executeAction(n), this.closeContextMenu();
      });
    }), document.body.appendChild(this.contextMenu);
  }
  handleContextMenu(e) {
    const n = e.target.closest("td");
    n && n.closest(".banking-advanced-table") && (e.preventDefault(), this.showContextMenu(e.clientX, e.clientY));
  }
  showContextMenu(e, t) {
    if (!this.contextMenu) return;
    this.contextMenu.style.display = "block", this.contextMenu.style.left = `${e}px`, this.contextMenu.style.top = `${t}px`;
    const n = this.contextMenu.getBoundingClientRect();
    n.right > window.innerWidth && (this.contextMenu.style.left = `${e - n.width}px`), n.bottom > window.innerHeight && (this.contextMenu.style.top = `${t - n.height}px`);
  }
  closeContextMenu() {
    this.contextMenu && (this.contextMenu.style.display = "none");
  }
  executeAction(e) {
    const [t, n, r] = this.getTable();
    if (!(!t || !r))
      switch (e) {
        case "insertRowAbove":
          this.insertRowAbove();
          break;
        case "insertRowBelow":
          this.insertRowBelow();
          break;
        case "insertColumnLeft":
          this.insertColumnLeft();
          break;
        case "insertColumnRight":
          this.insertColumnRight();
          break;
        case "mergeCells":
          this.mergeCells();
          break;
        case "unmergeCells":
          this.unmergeCells();
          break;
        case "deleteRow":
          this.deleteRow();
          break;
        case "deleteColumn":
          this.deleteColumn();
          break;
        case "deleteTable":
          this.deleteTable();
          break;
      }
  }
  // Column resize handling
  handleMouseMove(e) {
    if (this.isResizing) return;
    const n = e.target.closest("td");
    if (n && n.closest(".banking-advanced-table")) {
      const r = n.getBoundingClientRect();
      e.clientX >= r.right - 5 ? n.style.cursor = "col-resize" : n.style.cursor = "";
    }
  }
  handleMouseDown(e) {
    const n = e.target.closest("td");
    if (!n || !n.closest(".banking-advanced-table")) return;
    const r = n.getBoundingClientRect();
    if (e.clientX >= r.right - 5) {
      e.preventDefault(), this.isResizing = !0, this.resizeStartX = e.clientX, this.resizeStartWidth = n.offsetWidth;
      const [i, c, d] = this.getTableAtCell(n);
      i && d && (this.resizeTable = i, this.resizeColumnIndex = d.cellOffset());
    }
  }
  handleResizeMove(e) {
    if (!this.isResizing || !this.resizeTable) return;
    const t = e.clientX - this.resizeStartX, n = Math.max(50, this.resizeStartWidth + t);
    this.resizeTable.setColumnWidth(this.resizeColumnIndex, `${n}px`);
  }
  handleResizeEnd() {
    this.isResizing && (this.isResizing = !1, this.resizeTable = null, this.resizeColumnIndex = -1, this.quill.update(y.sources.USER));
  }
  // Cell selection for merge
  handleCellSelection(e) {
    const n = e.target.closest("td");
    if (!n || !n.closest(".banking-advanced-table")) {
      this.clearSelection();
      return;
    }
    e.shiftKey && this.selectedCells.size > 0 ? this.extendSelection(n) : (this.clearSelection(), this.selectCell(n));
  }
  selectCell(e) {
    e.classList.add("selected"), this.selectedCells.add(e);
  }
  extendSelection(e) {
    const t = Array.from(this.selectedCells)[0];
    if (!t) return;
    const n = t.closest("table");
    if (!n || n !== e.closest("table")) return;
    this.clearSelection();
    const r = t.parentElement.rowIndex, o = e.parentElement.rowIndex, i = t.cellIndex, c = e.cellIndex, d = Math.min(r, o), f = Math.max(r, o), h = Math.min(i, c), b = Math.max(i, c);
    this.tableSelection = {
      startRow: d,
      startCol: h,
      endRow: f,
      endCol: b
    };
    const v = n.querySelectorAll("tr");
    for (let A = d; A <= f; A++) {
      const I = v[A].querySelectorAll("td");
      for (let q = h; q <= b; q++)
        I[q] && this.selectCell(I[q]);
    }
  }
  clearSelection() {
    this.selectedCells.forEach((e) => {
      e.classList.remove("selected");
    }), this.selectedCells.clear(), this.tableSelection = null;
  }
  // Table operations
  getTable(e = this.quill.getSelection()) {
    var i;
    if (e == null) return [null, null, null, -1];
    const [t, n] = this.quill.getLine(e.index);
    if (t == null || t.statics.blotName !== z.blotName)
      return [null, null, null, -1];
    const r = t.parent;
    return [(i = r.parent) == null ? void 0 : i.parent, r, t, n];
  }
  getTableAtCell(e) {
    var i;
    const t = y.find(e);
    if (!t || t.statics.blotName !== z.blotName)
      return [null, null, null];
    const n = t, r = n.parent;
    return [(i = r.parent) == null ? void 0 : i.parent, r, n];
  }
  insertRowAbove() {
    const [e, t] = this.getTable();
    if (!e || !t) return;
    const n = t.rowOffset();
    e.insertRow(n), this.quill.update(y.sources.USER);
  }
  insertRowBelow() {
    const [e, t] = this.getTable();
    if (!e || !t) return;
    const n = t.rowOffset() + 1;
    e.insertRow(n), this.quill.update(y.sources.USER);
  }
  insertColumnLeft() {
    const [e, , t] = this.getTable();
    if (!e || !t) return;
    const n = t.cellOffset();
    e.insertColumn(n), this.quill.update(y.sources.USER);
  }
  insertColumnRight() {
    const [e, , t] = this.getTable();
    if (!e || !t) return;
    const n = t.cellOffset() + 1;
    e.insertColumn(n), this.quill.update(y.sources.USER);
  }
  mergeCells() {
    if (!this.tableSelection) return;
    const [e] = this.getTable();
    if (!e) return;
    const { startRow: t, startCol: n, endRow: r, endCol: o } = this.tableSelection;
    e.mergeCells(t, n, r, o), this.clearSelection(), this.quill.update(y.sources.USER);
  }
  unmergeCells() {
    const [e, t, n] = this.getTable();
    if (!e || !t || !n) return;
    const r = t.rowOffset(), o = n.cellOffset();
    e.unmergeCells(r, o), this.quill.update(y.sources.USER);
  }
  deleteRow() {
    const [e, t] = this.getTable();
    if (!e || !t) return;
    const n = t.rowOffset();
    e.deleteRow(n), this.quill.update(y.sources.USER);
  }
  deleteColumn() {
    const [e, , t] = this.getTable();
    if (!e || !t) return;
    const n = t.cellOffset();
    e.deleteColumn(n), this.quill.update(y.sources.USER);
  }
  deleteTable() {
    const [e] = this.getTable();
    if (!e) return;
    const t = e.offset(this.quill.scroll);
    e.remove(), this.quill.update(y.sources.USER), this.quill.setSelection(t, y.sources.SILENT);
  }
  balanceTables() {
    this.quill.scroll.descendants(oe).forEach((e) => {
      e.balanceCells();
    });
  }
  listenBalanceCells() {
    this.quill.on(y.events.SCROLL_OPTIMIZE, (e) => {
      e.some((t) => {
        const n = t.target.tagName;
        return ["TD", "TR", "TBODY", "TABLE"].includes(n) ? (this.quill.once(y.events.TEXT_CHANGE, (r, o, i) => {
          i === y.sources.USER && this.balanceTables();
        }), !0) : !1;
      });
    });
  }
  /**
   * Insert a new table with specified dimensions
   */
  insertTable(e, t) {
    const n = this.quill.getSelection();
    if (n == null) return;
    let o = `<table class="banking-advanced-table" data-table-id="${dt()}" style="width: 100%; border-collapse: collapse;"><tbody>`;
    for (let i = 0; i < e; i++) {
      const c = se();
      o += "<tr>";
      for (let d = 0; d < t; d++)
        o += `<td class="banking-table-cell" data-row="${c}" style="border: 1px solid #d1d5db; padding: 8px; min-width: 80px;"><br></td>`;
      o += "</tr>";
    }
    o += "</tbody></table><p><br></p>", this.quill.clipboard.dangerouslyPasteHTML(n.index, o, y.sources.USER), this.quill.setSelection(n.index + 1, y.sources.SILENT);
  }
  destroy() {
    this.contextMenu && this.contextMenu.remove(), document.removeEventListener("click", this.closeContextMenu.bind(this)), document.removeEventListener("mousemove", this.handleResizeMove.bind(this)), document.removeEventListener("mouseup", this.handleResizeEnd.bind(this));
  }
}
x(ut, "DEFAULTS", {
  contextMenu: !0,
  resizable: !0
});
const ht = y.import("blots/inline"), re = class re extends ht {
  static create(l) {
    const e = super.create();
    return typeof l == "string" ? e.setAttribute("data-suggestion-id", l) : l && (e.setAttribute("data-suggestion-id", l.id), e.setAttribute("data-suggestion-type", "insert"), e.setAttribute("data-author", l.author), e.setAttribute("data-author-id", l.authorId), e.setAttribute("data-timestamp", String(l.timestamp))), e.classList.add("suggestion-marker"), e.setAttribute("data-author", l && typeof l != "string" ? l.author : "Unknown"), e;
  }
  static formats(l) {
    if (l.hasAttribute("data-suggestion-id"))
      return {
        id: l.getAttribute("data-suggestion-id") || "",
        type: "insert",
        author: l.getAttribute("data-author") || "Unknown",
        authorId: l.getAttribute("data-author-id") || "",
        timestamp: parseInt(l.getAttribute("data-timestamp") || "0", 10)
      };
  }
  static value(l) {
    return re.formats(l);
  }
  format(l, e) {
    l === re.blotName && e ? typeof e == "object" && (this.domNode.setAttribute("data-suggestion-id", e.id), this.domNode.setAttribute("data-author", e.author), this.domNode.setAttribute("data-author-id", e.authorId), this.domNode.setAttribute("data-timestamp", String(e.timestamp))) : super.format(l, e);
  }
};
x(re, "blotName", "suggestion-insert"), x(re, "tagName", "SPAN"), x(re, "className", "suggestion-insert");
let _e = re;
const ie = class ie extends ht {
  static create(l) {
    const e = super.create();
    return typeof l == "string" ? e.setAttribute("data-suggestion-id", l) : l && (e.setAttribute("data-suggestion-id", l.id), e.setAttribute("data-suggestion-type", "delete"), e.setAttribute("data-author", l.author), e.setAttribute("data-author-id", l.authorId), e.setAttribute("data-timestamp", String(l.timestamp)), l.originalText && e.setAttribute("data-original-text", l.originalText)), e.classList.add("suggestion-marker"), e.setAttribute("data-author", l && typeof l != "string" ? l.author : "Unknown"), e;
  }
  static formats(l) {
    if (l.hasAttribute("data-suggestion-id"))
      return {
        id: l.getAttribute("data-suggestion-id") || "",
        type: "delete",
        author: l.getAttribute("data-author") || "Unknown",
        authorId: l.getAttribute("data-author-id") || "",
        timestamp: parseInt(l.getAttribute("data-timestamp") || "0", 10),
        originalText: l.getAttribute("data-original-text") || void 0
      };
  }
  static value(l) {
    return ie.formats(l);
  }
  format(l, e) {
    l === ie.blotName && e ? typeof e == "object" && (this.domNode.setAttribute("data-suggestion-id", e.id), this.domNode.setAttribute("data-author", e.author), this.domNode.setAttribute("data-author-id", e.authorId), this.domNode.setAttribute("data-timestamp", String(e.timestamp)), e.originalText && this.domNode.setAttribute("data-original-text", e.originalText)) : super.format(l, e);
  }
};
x(ie, "blotName", "suggestion-delete"), x(ie, "tagName", "SPAN"), x(ie, "className", "suggestion-delete");
let Fe = ie;
function Qt(m) {
  m.register(_e, !0), m.register(Fe, !0);
}
function at() {
  return `sug-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
const en = y.import("core/module"), Ae = class Ae extends en {
  constructor(e, t) {
    super(e, t);
    x(this, "quill");
    x(this, "options");
    x(this, "mode", "editing");
    x(this, "tooltip", null);
    x(this, "currentSuggestion", null);
    x(this, "suggestions", /* @__PURE__ */ new Map());
    x(this, "originalHandlers", {});
    Qt(y), this.quill = e, this.options = { ...Ae.DEFAULTS, ...t }, this.createTooltip(), this.setupEventListeners(), this.interceptKeyboardHandlers();
  }
  createTooltip() {
    var e, t;
    this.tooltip = document.createElement("div"), this.tooltip.className = "suggestion-tooltip", this.tooltip.style.display = "none", this.tooltip.innerHTML = `
      <button class="accept" title="Accept this change">
        ✓ Accept
      </button>
      <button class="reject" title="Reject this change">
        ✗ Reject
      </button>
    `, (e = this.tooltip.querySelector(".accept")) == null || e.addEventListener("click", (n) => {
      n.stopPropagation(), this.acceptCurrentSuggestion();
    }), (t = this.tooltip.querySelector(".reject")) == null || t.addEventListener("click", (n) => {
      n.stopPropagation(), this.rejectCurrentSuggestion();
    }), document.body.appendChild(this.tooltip);
  }
  setupEventListeners() {
    this.quill.root.addEventListener("click", this.handleClick.bind(this)), document.addEventListener("click", this.hideTooltip.bind(this)), this.quill.on("text-change", this.handleTextChange.bind(this));
  }
  interceptKeyboardHandlers() {
    var r, o;
    const e = this.quill.getModule("keyboard");
    if (!e) return;
    const t = (r = e.bindings.Delete) == null ? void 0 : r[0], n = (o = e.bindings.Backspace) == null ? void 0 : o[0];
    t && (this.originalHandlers.delete = t.handler, t.handler = (i, c) => {
      var d, f;
      return this.mode === "suggesting" ? this.handleSuggestionDelete(i, "forward") : (f = (d = this.originalHandlers).delete) == null ? void 0 : f.call(d, i, c);
    }), n && (this.originalHandlers.backspace = n.handler, n.handler = (i, c) => {
      var d, f;
      return this.mode === "suggesting" ? this.handleSuggestionDelete(i, "backward") : (f = (d = this.originalHandlers).backspace) == null ? void 0 : f.call(d, i, c);
    });
  }
  handleClick(e) {
    const n = e.target.closest(".suggestion-insert, .suggestion-delete");
    if (n) {
      e.stopPropagation();
      const r = n.getAttribute("data-suggestion-id");
      r && this.showTooltipForSuggestion(n, r);
    }
  }
  showTooltipForSuggestion(e, t) {
    if (!this.tooltip) return;
    const n = e.getBoundingClientRect(), r = window.pageYOffset || document.documentElement.scrollTop, o = window.pageXOffset || document.documentElement.scrollLeft;
    this.tooltip.style.display = "flex", this.tooltip.style.left = `${n.left + o}px`, this.tooltip.style.top = `${n.bottom + r + 5}px`, this.currentSuggestion = this.getSuggestionFromElement(e);
  }
  hideTooltip() {
    this.tooltip && (this.tooltip.style.display = "none"), this.currentSuggestion = null;
  }
  getSuggestionFromElement(e) {
    const t = e.getAttribute("data-suggestion-id");
    if (!t) return null;
    const n = y.find(e);
    if (!n) return null;
    const r = this.quill.getIndex(n), o = n.length(), i = e.textContent || "";
    return {
      id: t,
      type: e.classList.contains("suggestion-insert") ? "insert" : "delete",
      author: {
        id: e.getAttribute("data-author-id") || "",
        name: e.getAttribute("data-author") || "Unknown"
      },
      timestamp: parseInt(e.getAttribute("data-timestamp") || "0", 10),
      index: r,
      length: o,
      text: i,
      originalText: e.getAttribute("data-original-text") || void 0
    };
  }
  acceptCurrentSuggestion() {
    var o, i;
    if (!this.currentSuggestion) return;
    const { type: e, index: t, length: n, id: r } = this.currentSuggestion;
    e === "insert" ? this.quill.formatText(t, n, "suggestion-insert", !1, y.sources.USER) : this.quill.deleteText(t, n, y.sources.USER), this.suggestions.delete(r), (i = (o = this.options).onSuggestionAccept) == null || i.call(o, this.currentSuggestion), this.hideTooltip();
  }
  rejectCurrentSuggestion() {
    var i, c;
    if (!this.currentSuggestion) return;
    const { type: e, index: t, length: n, id: r, originalText: o } = this.currentSuggestion;
    e === "insert" ? this.quill.deleteText(t, n, y.sources.USER) : this.quill.formatText(t, n, "suggestion-delete", !1, y.sources.USER), this.suggestions.delete(r), (c = (i = this.options).onSuggestionReject) == null || c.call(i, this.currentSuggestion), this.hideTooltip();
  }
  handleTextChange(e, t, n) {
    n !== y.sources.USER || this.mode !== "suggesting" || e.ops.forEach((r, o) => {
      var i;
      r.insert && typeof r.insert == "string" && !((i = r.attributes) != null && i["suggestion-insert"]) && setTimeout(() => {
        this.markInsertionAsSuggestion(e, o);
      }, 0);
    });
  }
  markInsertionAsSuggestion(e, t) {
    var f, h;
    let n = 0;
    for (let b = 0; b < t; b++) {
      const v = e.ops[b];
      v.retain && (n += v.retain), v.insert && (typeof v.insert == "string" ? n += v.insert.length : n += 1);
    }
    const r = e.ops[t];
    if (!r.insert || typeof r.insert != "string") return;
    const o = r.insert.length, i = {
      id: at(),
      type: "insert",
      author: this.options.user.name,
      authorId: this.options.user.id,
      timestamp: Date.now()
    };
    if (this.quill.getFormat(n, o)["suggestion-insert"]) return;
    this.quill.formatText(n, o, "suggestion-insert", i, y.sources.SILENT);
    const d = {
      ...i,
      index: n,
      length: o,
      text: r.insert,
      author: this.options.user
    };
    this.suggestions.set(d.id, d), (h = (f = this.options).onSuggestionCreate) == null || h.call(f, d);
  }
  handleSuggestionDelete(e, t) {
    var d, f;
    if (!e) return !0;
    let n = e.index, r = e.length || 1;
    t === "backward" && e.length === 0 && (n = Math.max(0, n - 1));
    const o = this.quill.getText(n, r);
    if (!o || o === `
`) return !0;
    const i = {
      id: at(),
      type: "delete",
      author: this.options.user.name,
      authorId: this.options.user.id,
      timestamp: Date.now(),
      originalText: o
    };
    this.quill.formatText(n, r, "suggestion-delete", i, y.sources.USER), t === "forward" ? this.quill.setSelection(n + r, 0, y.sources.SILENT) : this.quill.setSelection(n, 0, y.sources.SILENT);
    const c = {
      ...i,
      index: n,
      length: r,
      text: o,
      author: this.options.user
    };
    return this.suggestions.set(c.id, c), (f = (d = this.options).onSuggestionCreate) == null || f.call(d, c), !1;
  }
  setMode(e) {
    var t, n;
    this.mode = e, (n = (t = this.options).onModeChange) == null || n.call(t, e);
  }
  getMode() {
    return this.mode;
  }
  toggleMode() {
    this.setMode(this.mode === "editing" ? "suggesting" : "editing");
  }
  setUser(e) {
    this.options.user = e;
  }
  getUser() {
    return this.options.user;
  }
  getSuggestions() {
    return Array.from(this.suggestions.values());
  }
  acceptAllSuggestions() {
    this.getSuggestions().sort((t, n) => n.index - t.index).forEach((t) => {
      this.currentSuggestion = t, this.acceptCurrentSuggestion();
    });
  }
  rejectAllSuggestions() {
    this.getSuggestions().sort((t, n) => n.index - t.index).forEach((t) => {
      this.currentSuggestion = t, this.rejectCurrentSuggestion();
    });
  }
  destroy() {
    this.tooltip && this.tooltip.remove(), document.removeEventListener("click", this.hideTooltip.bind(this));
  }
};
x(Ae, "DEFAULTS", {
  enabled: !0,
  user: {
    id: "default-user",
    name: "User"
  }
});
let Ue = Ae;
const tn = y.import("blots/inline"), ee = class ee extends tn {
  static create(l) {
    const e = super.create(), t = typeof l == "string" ? l : l == null ? void 0 : l.threadId;
    return t && e.setAttribute("data-thread-id", t), e;
  }
  static formats(l) {
    const e = l.getAttribute("data-thread-id");
    if (e)
      return { threadId: e };
  }
  static value(l) {
    return ee.formats(l);
  }
  format(l, e) {
    if (l === ee.blotName && e) {
      const t = typeof e == "string" ? e : e.threadId;
      this.domNode.setAttribute("data-thread-id", t);
    } else l === ee.blotName && !e ? (this.domNode.removeAttribute("data-thread-id"), this.unwrap()) : super.format(l, e);
  }
  getThreadId() {
    return this.domNode.getAttribute("data-thread-id");
  }
};
x(ee, "blotName", "comment-highlight"), x(ee, "tagName", "SPAN"), x(ee, "className", "comment-highlight");
let $e = ee;
function nn(m) {
  m.register($e, !0);
}
function sn() {
  return `thread-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
const rn = y.import("core/module"), Re = class Re extends rn {
  constructor(e, t) {
    super(e, t);
    x(this, "quill");
    x(this, "options");
    x(this, "threads", /* @__PURE__ */ new Map());
    x(this, "activeThreadId", null);
    x(this, "addCommentButton", null);
    x(this, "showButtonTimeout", null);
    nn(y), this.quill = e, this.options = { ...Re.DEFAULTS, ...t }, this.createAddCommentButton(), this.setupEventListeners();
  }
  createAddCommentButton() {
    this.addCommentButton = document.createElement("button"), this.addCommentButton.className = "add-comment-btn", this.addCommentButton.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
      </svg>
    `, this.addCommentButton.style.display = "none", this.addCommentButton.title = "Add comment", this.addCommentButton.addEventListener("click", (e) => {
      e.stopPropagation(), this.createThreadFromSelection();
    }), document.body.appendChild(this.addCommentButton);
  }
  setupEventListeners() {
    this.quill.on("selection-change", this.handleSelectionChange.bind(this)), this.quill.root.addEventListener("click", this.handleClick.bind(this)), document.addEventListener("click", this.handleDocumentClick.bind(this));
  }
  handleSelectionChange(e, t, n) {
    if (this.showButtonTimeout && clearTimeout(this.showButtonTimeout), !e || e.length === 0) {
      this.hideAddCommentButton();
      return;
    }
    this.showButtonTimeout = setTimeout(() => {
      this.showAddCommentButton(e);
    }, 200);
  }
  showAddCommentButton(e) {
    if (!this.addCommentButton) return;
    const t = this.quill.getBounds(e.index, e.length), n = this.quill.container.getBoundingClientRect(), r = n.top + t.top + window.scrollY, o = n.left + t.right + window.scrollX + 10;
    this.addCommentButton.style.display = "block", this.addCommentButton.style.top = `${r}px`, this.addCommentButton.style.left = `${o}px`;
  }
  hideAddCommentButton() {
    this.addCommentButton && (this.addCommentButton.style.display = "none");
  }
  handleClick(e) {
    const n = e.target.closest(".comment-highlight");
    if (n) {
      const r = n.getAttribute("data-thread-id");
      r && this.setActiveThread(r);
    }
  }
  handleDocumentClick(e) {
    const t = e.target;
    !t.closest(".add-comment-btn") && !t.closest(".ql-editor") && this.hideAddCommentButton();
  }
  createThreadFromSelection() {
    var o, i;
    const e = this.quill.getSelection();
    if (!e || e.length === 0) return;
    const t = this.quill.getText(e.index, e.length), n = sn(), r = {
      id: n,
      comments: [],
      selectedText: t,
      index: e.index,
      length: e.length,
      resolved: !1,
      createdAt: Date.now()
    };
    this.quill.formatText(
      e.index,
      e.length,
      "comment-highlight",
      { threadId: n },
      y.sources.USER
    ), this.threads.set(n, r), this.setActiveThread(n), this.hideAddCommentButton(), (i = (o = this.options).onThreadCreate) == null || i.call(o, r);
  }
  addCommentToThread(e, t) {
    var o, i;
    const n = this.threads.get(e);
    if (!n) return null;
    const r = {
      id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      threadId: e,
      author: this.options.user,
      content: t,
      timestamp: Date.now(),
      isReply: n.comments.length > 0
    };
    return n.comments.push(r), (i = (o = this.options).onCommentAdd) == null || i.call(o, r), r;
  }
  resolveThread(e) {
    var n, r;
    const t = this.threads.get(e);
    t && (t.resolved = !0, this.removeThreadHighlight(e), (r = (n = this.options).onThreadResolve) == null || r.call(n, e));
  }
  deleteThread(e) {
    var n, r;
    this.threads.get(e) && (this.removeThreadHighlight(e), this.threads.delete(e), this.activeThreadId === e && this.setActiveThread(null), (r = (n = this.options).onThreadDelete) == null || r.call(n, e));
  }
  removeThreadHighlight(e) {
    this.quill.root.querySelectorAll(`[data-thread-id="${e}"]`).forEach((n) => {
      const r = y.find(n);
      if (r) {
        const o = this.quill.getIndex(r), i = r.length();
        this.quill.formatText(o, i, "comment-highlight", !1, y.sources.SILENT);
      }
    });
  }
  setActiveThread(e) {
    var t, n;
    this.activeThreadId && this.quill.root.querySelectorAll(
      `[data-thread-id="${this.activeThreadId}"]`
    ).forEach((o) => {
      o.classList.remove("active");
    }), this.activeThreadId = e, e && this.quill.root.querySelectorAll(`[data-thread-id="${e}"]`).forEach((o) => {
      o.classList.add("active");
    }), (n = (t = this.options).onActiveThreadChange) == null || n.call(t, e);
  }
  getActiveThread() {
    return this.activeThreadId && this.threads.get(this.activeThreadId) || null;
  }
  getAllThreads() {
    return Array.from(this.threads.values());
  }
  getUnresolvedThreads() {
    return this.getAllThreads().filter((e) => !e.resolved);
  }
  getResolvedThreads() {
    return this.getAllThreads().filter((e) => e.resolved);
  }
  setUser(e) {
    this.options.user = e;
  }
  getUser() {
    return this.options.user;
  }
  // Import threads from external source (e.g., from server)
  importThreads(e) {
    e.forEach((t) => {
      this.threads.set(t.id, t);
      try {
        this.quill.formatText(
          t.index,
          t.length,
          "comment-highlight",
          { threadId: t.id },
          y.sources.SILENT
        );
      } catch {
        console.warn(`Could not apply highlight for thread ${t.id}`);
      }
    });
  }
  // Export threads for saving
  exportThreads() {
    const e = this.getAllThreads();
    return e.forEach((t) => {
      const n = this.quill.root.querySelector(`[data-thread-id="${t.id}"]`);
      if (n) {
        const r = y.find(n);
        r && (t.index = this.quill.getIndex(r), t.length = r.length());
      }
    }), e;
  }
  destroy() {
    this.addCommentButton && this.addCommentButton.remove(), this.showButtonTimeout && clearTimeout(this.showButtonTimeout), document.removeEventListener("click", this.handleDocumentClick.bind(this));
  }
};
x(Re, "DEFAULTS", {
  enabled: !0,
  user: {
    id: "default-user",
    name: "User"
  }
});
let ze = Re;
const on = y.import("modules/clipboard"), je = class je extends on {
  constructor(e, t) {
    super(e, t);
    x(this, "options");
    this.options = { ...je.DEFAULTS, ...t };
  }
  /**
   * Override the normalizeHTML method to clean Word content
   */
  normalizeHTML(e) {
    super.normalizeHTML(e), this.cleanMSWordContent(e), this.cleanGoogleDocsContent(e), this.normalizeStyles(e);
  }
  /**
   * Deep clean MS Word content
   */
  cleanMSWordContent(e) {
    (e.documentElement.getAttribute("xmlns:w") === "urn:schemas-microsoft-com:office:word" || e.documentElement.innerHTML.includes("urn:schemas-microsoft-com:office") || e.documentElement.innerHTML.includes("mso-") || e.documentElement.innerHTML.includes("MsoNormal")) && (this.removeWordXMLElements(e), this.cleanMsoClasses(e), this.removeConditionalComments(e), this.cleanWordStyles(e), this.convertWordLists(e), this.handleImages(e), this.cleanEmptyElements(e));
  }
  /**
   * Remove Word XML elements (o:p, w:*, etc.)
   */
  removeWordXMLElements(e) {
    e.querySelectorAll(
      "o\\:p, o\\:smarttagtype, w\\:sdt, w\\:sdtpr, w\\:sdtcontent, xml, style, meta, link, title, head"
    ).forEach((r) => {
      if (r.tagName.toLowerCase() === "o:p") {
        const o = r.parentNode;
        for (; r.firstChild; )
          o == null || o.insertBefore(r.firstChild, r);
      }
      r.remove();
    }), ["o:p", "v:shapetype", "v:shape", "v:textbox", "w:WordDocument"].forEach((r) => {
      const o = e.getElementsByTagName(r);
      for (; o.length > 0; )
        o[0].remove();
    });
  }
  /**
   * Clean MsoNormal and other MS-specific classes
   */
  cleanMsoClasses(e) {
    e.querySelectorAll('[class*="Mso"]').forEach((n) => {
      const r = n, o = r.className.split(" ").filter((i) => !i.startsWith("Mso") && i.trim() !== "");
      o.length === 0 ? r.removeAttribute("class") : r.className = o.join(" ");
    });
  }
  /**
   * Remove conditional comments (<!--[if ...]> ... <![endif]-->)
   */
  removeConditionalComments(e) {
    const n = e.body.innerHTML.replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, "").replace(/<!--\[if[\s\S]*?endif\]-->/gi, "").replace(/<!\[if[\s\S]*?\]>/gi, "").replace(/<!\[endif\]>/gi, "");
    e.body.innerHTML = n;
  }
  /**
   * Clean Word-specific inline styles
   */
  cleanWordStyles(e) {
    e.querySelectorAll("[style]").forEach((n) => {
      const r = n, o = r.getAttribute("style") || "", i = [];
      o.split(";").forEach((d) => {
        const f = d.trim();
        if (!f) return;
        const [h] = f.split(":").map((b) => b.trim());
        this.isWordSpecificStyle(h) || this.isValidCSSProperty(h) && i.push(f);
      }), i.length > 0 ? r.setAttribute("style", i.join("; ")) : r.removeAttribute("style");
    });
  }
  /**
   * Check if a style property is Word-specific
   */
  isWordSpecificStyle(e) {
    return [
      "mso-",
      "tab-stops",
      "panose-",
      "font-kerning",
      "text-justify-trim",
      "text-kashida-space",
      "text-combine-upright",
      "word-wrap",
      "word-break",
      "line-break",
      "layout-grid",
      "page-break",
      "punctuation-"
    ].some((n) => e.toLowerCase().startsWith(n));
  }
  /**
   * Check if a CSS property is valid for our purposes
   */
  isValidCSSProperty(e) {
    return [
      "font-weight",
      "font-style",
      "font-size",
      "font-family",
      "color",
      "background-color",
      "background",
      "text-decoration",
      "text-align",
      "margin",
      "padding",
      "border",
      "width",
      "height"
    ].some((n) => e.toLowerCase().startsWith(n));
  }
  /**
   * Convert Word list formatting to proper HTML lists
   */
  convertWordLists(e) {
    const t = e.querySelectorAll('[style*="mso-list"]');
    if (t.length === 0) return;
    let n = null, r = null;
    t.forEach((o) => {
      var b, v;
      const i = o, c = i.getAttribute("style") || "";
      if (c.includes("mso-list:Ignore")) {
        i.remove();
        return;
      }
      const f = c.includes("mso-list:l") && !c.includes("bullet") ? "ol" : "ul";
      (!n || r && !this.areAdjacent(r, i)) && (n = e.createElement(f), (b = i.parentNode) == null || b.insertBefore(n, i));
      const h = e.createElement("li");
      for (; i.firstChild; )
        h.appendChild(i.firstChild);
      if (((v = h.firstChild) == null ? void 0 : v.nodeType) === Node.TEXT_NODE) {
        const A = h.firstChild.textContent || "";
        h.firstChild.textContent = A.replace(/^[\s\u00A0]*[·•○■□▪▫–—\d]+[\.\)\]]*\s*/u, "");
      }
      n.appendChild(h), r = i, i.remove();
    });
  }
  /**
   * Check if two elements are adjacent siblings
   */
  areAdjacent(e, t) {
    return e.nextElementSibling === t;
  }
  /**
   * Handle images (strip or convert to placeholder)
   */
  handleImages(e) {
    e.querySelectorAll("img").forEach((r) => {
      var i;
      const o = r.getAttribute("src") || "";
      if (o.startsWith("data:") || o.startsWith("file://")) {
        if (this.options.stripImages)
          r.remove();
        else if (this.options.convertImagesToPlaceholder) {
          const c = e.createElement("span");
          c.textContent = "[Image]", c.style.cssText = "background: #f0f0f0; padding: 2px 8px; border-radius: 4px; color: #666;", (i = r.parentNode) == null || i.replaceChild(c, r);
        }
      }
    }), e.querySelectorAll("v\\:imagedata, v\\:fill").forEach((r) => r.remove());
  }
  /**
   * Clean empty elements
   */
  cleanEmptyElements(e) {
    e.querySelectorAll("span:empty").forEach((o) => o.remove()), e.querySelectorAll("p").forEach((o) => {
      var i, c, d;
      !((i = o.textContent) != null && i.trim()) && !o.querySelector("br, img") && (((c = o.previousElementSibling) == null ? void 0 : c.tagName) === "P" || ((d = o.nextElementSibling) == null ? void 0 : d.tagName) === "P") && o.remove();
    }), e.querySelectorAll("span > span:only-child, div > div:only-child").forEach((o) => {
      const i = o.parentNode;
      if (i && !o.hasAttribute("class") && !o.hasAttribute("style")) {
        for (; o.firstChild; )
          i.insertBefore(o.firstChild, o);
        o.remove();
      }
    });
  }
  /**
   * Clean Google Docs content
   */
  cleanGoogleDocsContent(e) {
    if (!e.documentElement.innerHTML.includes("docs-internal-guid")) return;
    e.querySelectorAll('[id*="docs-internal-guid"]').forEach((o) => {
      const i = o.parentNode;
      for (; o.firstChild; )
        i == null || i.insertBefore(o.firstChild, o);
      o.remove();
    }), e.querySelectorAll("[style]").forEach((o) => {
      const i = o, d = (i.getAttribute("style") || "").replace(/font-variant-ligatures:\s*[^;]+;?/gi, "").replace(/font-variant-caps:\s*[^;]+;?/gi, "").replace(/font-variant-east-asian:\s*[^;]+;?/gi, "").replace(/font-variant-position:\s*[^;]+;?/gi, "").replace(/letter-spacing:\s*0px;?/gi, "").replace(/-webkit-text-stroke-width:\s*[^;]+;?/gi, "").trim();
      d ? i.setAttribute("style", d) : i.removeAttribute("style");
    });
  }
  /**
   * Normalize remaining styles to ensure consistency
   */
  normalizeStyles(e) {
    e.querySelectorAll('[style*="font-weight"]').forEach((o) => {
      const i = o, c = i.style, d = c.fontWeight;
      if (d && (parseInt(d, 10) >= 600 || d === "bold")) {
        const f = e.createElement("strong");
        for (; i.firstChild; )
          f.appendChild(i.firstChild);
        i.appendChild(f), c.fontWeight = "";
      }
    }), e.querySelectorAll('[style*="font-style"]').forEach((o) => {
      const i = o, c = i.style;
      if (c.fontStyle === "italic") {
        const d = e.createElement("em");
        for (; i.firstChild; )
          d.appendChild(i.firstChild);
        i.appendChild(d), c.fontStyle = "";
      }
    }), e.querySelectorAll('[style*="text-decoration"]').forEach((o) => {
      var d;
      const i = o, c = i.style;
      if ((d = c.textDecoration) != null && d.includes("underline")) {
        const f = e.createElement("u");
        for (; i.firstChild; )
          f.appendChild(i.firstChild);
        i.appendChild(f), c.textDecoration = "";
      }
    });
  }
};
x(je, "DEFAULTS", {
  enabled: !0,
  stripImages: !1,
  convertImagesToPlaceholder: !0
});
let We = je;
const ln = {
  baseFontFamily: "Arial, Helvetica, sans-serif",
  baseFontSize: "14px",
  baseLineHeight: "1.5",
  baseColor: "#333333",
  linkColor: "#0066cc",
  linkUnderline: !0,
  tableBorder: "1px solid #dddddd",
  tableCellPadding: "8px",
  maxWidth: "600px",
  acceptSuggestions: !0,
  stripComments: !0,
  wrapInTable: !0,
  backgroundColor: "#ffffff"
}, an = {
  // Block elements
  p: {
    margin: "0 0 16px 0",
    padding: "0"
  },
  h1: {
    margin: "0 0 16px 0",
    padding: "0",
    "font-size": "32px",
    "font-weight": "bold",
    "line-height": "1.2"
  },
  h2: {
    margin: "0 0 14px 0",
    padding: "0",
    "font-size": "24px",
    "font-weight": "bold",
    "line-height": "1.3"
  },
  h3: {
    margin: "0 0 12px 0",
    padding: "0",
    "font-size": "20px",
    "font-weight": "bold",
    "line-height": "1.4"
  },
  h4: {
    margin: "0 0 10px 0",
    padding: "0",
    "font-size": "16px",
    "font-weight": "bold",
    "line-height": "1.4"
  },
  blockquote: {
    margin: "0 0 16px 0",
    padding: "10px 20px",
    "border-left": "4px solid #dddddd",
    "background-color": "#f9f9f9"
  },
  pre: {
    margin: "0 0 16px 0",
    padding: "16px",
    "background-color": "#f4f4f4",
    "border-radius": "4px",
    "overflow-x": "auto",
    "font-family": "Consolas, Monaco, monospace",
    "font-size": "13px",
    "white-space": "pre-wrap"
  },
  ul: {
    margin: "0 0 16px 0",
    padding: "0 0 0 30px"
  },
  ol: {
    margin: "0 0 16px 0",
    padding: "0 0 0 30px"
  },
  li: {
    margin: "0 0 8px 0",
    padding: "0"
  },
  table: {
    "border-collapse": "collapse",
    width: "100%",
    margin: "0 0 16px 0"
  },
  th: {
    "text-align": "left",
    "font-weight": "bold",
    "background-color": "#f4f4f4"
  },
  td: {
    "vertical-align": "top"
  },
  // Inline elements
  strong: {
    "font-weight": "bold"
  },
  b: {
    "font-weight": "bold"
  },
  em: {
    "font-style": "italic"
  },
  i: {
    "font-style": "italic"
  },
  u: {
    "text-decoration": "underline"
  },
  s: {
    "text-decoration": "line-through"
  },
  strike: {
    "text-decoration": "line-through"
  },
  sub: {
    "vertical-align": "sub",
    "font-size": "0.8em"
  },
  sup: {
    "vertical-align": "super",
    "font-size": "0.8em"
  },
  code: {
    "font-family": "Consolas, Monaco, monospace",
    "font-size": "0.9em",
    "background-color": "#f4f4f4",
    padding: "2px 4px",
    "border-radius": "3px"
  },
  img: {
    "max-width": "100%",
    height: "auto",
    display: "block",
    margin: "0 auto 16px auto"
  }
}, cn = {
  "ql-align-center": { "text-align": "center" },
  "ql-align-right": { "text-align": "right" },
  "ql-align-justify": { "text-align": "justify" },
  "ql-indent-1": { "padding-left": "30px" },
  "ql-indent-2": { "padding-left": "60px" },
  "ql-indent-3": { "padding-left": "90px" },
  "ql-indent-4": { "padding-left": "120px" },
  "ql-indent-5": { "padding-left": "150px" },
  "ql-indent-6": { "padding-left": "180px" },
  "ql-indent-7": { "padding-left": "210px" },
  "ql-indent-8": { "padding-left": "240px" },
  "ql-font-serif": { "font-family": "Georgia, Times New Roman, serif" },
  "ql-font-monospace": { "font-family": "Consolas, Monaco, monospace" },
  "ql-size-small": { "font-size": "0.75em" },
  "ql-size-large": { "font-size": "1.5em" },
  "ql-size-huge": { "font-size": "2.5em" }
};
function me(m, l = {}) {
  const e = { ...ln, ...l }, n = new DOMParser().parseFromString(m, "text/html");
  e.acceptSuggestions && dn(n), e.stripComments && un(n), ft(n.body, e);
  let r = n.body.innerHTML;
  return e.wrapInTable && (r = fn(r, e)), r;
}
function dn(m, l) {
  m.querySelectorAll(".suggestion-insert").forEach((n) => {
    {
      const r = n.parentNode;
      for (; n.firstChild; )
        r == null || r.insertBefore(n.firstChild, n);
      n.remove();
    }
  }), m.querySelectorAll(".suggestion-delete").forEach((n) => {
    n.remove();
  });
}
function un(m) {
  m.querySelectorAll(".comment-highlight").forEach((e) => {
    const t = e.parentNode;
    for (; e.firstChild; )
      t == null || t.insertBefore(e.firstChild, e);
    e.remove();
  });
}
function ft(m, l) {
  Array.from(m.children).forEach((b) => {
    ft(b, l);
  });
  const e = m.tagName.toLowerCase(), t = m, n = an[e] || {}, r = {};
  t.className && t.className.split(" ").forEach((v) => {
    const A = cn[v];
    A && Object.assign(r, A);
  });
  const o = t.getAttribute("style") || "", i = hn(o), c = ["p", "h1", "h2", "h3", "h4", "h5", "h6", "li", "td", "th", "blockquote"].includes(e), d = {};
  c && (d["font-family"] = l.baseFontFamily, d["font-size"] = l.baseFontSize, d["line-height"] = l.baseLineHeight, d.color = l.baseColor), e === "a" && (d.color = l.linkColor, l.linkUnderline && (d["text-decoration"] = "underline")), e === "table" && (n.border = l.tableBorder), (e === "td" || e === "th") && (n.border = l.tableBorder, n.padding = l.tableCellPadding);
  const f = {
    ...d,
    ...n,
    ...r,
    ...i
  }, h = Object.entries(f).map(([b, v]) => `${b}: ${v}`).join("; ");
  h && t.setAttribute("style", h), t.removeAttribute("class"), Array.from(t.attributes).filter((b) => b.name.startsWith("data-")).forEach((b) => t.removeAttribute(b.name));
}
function hn(m) {
  const l = {};
  return m.split(";").forEach((e) => {
    const [t, n] = e.split(":").map((r) => r.trim());
    t && n && (l[t] = n);
  }), l;
}
function fn(m, l) {
  return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email</title>
  <!--[if mso]>
  <style type="text/css">
    table { border-collapse: collapse; }
    td, th { padding: ${l.tableCellPadding}; }
  </style>
  <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: ${l.baseFontFamily};">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="${l.maxWidth}" style="max-width: ${l.maxWidth}; background-color: ${l.backgroundColor}; border-radius: 4px;">
          <tr>
            <td style="padding: 30px; font-family: ${l.baseFontFamily}; font-size: ${l.baseFontSize}; line-height: ${l.baseLineHeight}; color: ${l.baseColor};">
              ${m}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}
function wn(m, l = {}) {
  const e = m.getSemanticHTML();
  return me(e, l);
}
function yn(m) {
  return me(m, {
    wrapInTable: !1,
    acceptSuggestions: !0,
    stripComments: !0
  });
}
async function Cn(m, l = {}) {
  try {
    const e = me(m, l);
    return await navigator.clipboard.writeText(e), !0;
  } catch (e) {
    return console.error("Failed to copy to clipboard:", e), !1;
  }
}
y.register("modules/advancedTable", ut);
y.register("modules/suggestion", Ue);
y.register("modules/comment", ze);
y.register("modules/clipboard", We, !0);
const mn = {
  id: "default-user",
  name: "User"
}, gn = _t(
  ({
    defaultValue: m,
    user: l = mn,
    placeholder: e = "Start typing...",
    readOnly: t = !1,
    initialMode: n = "editing",
    showCommentsSidebar: r = !0,
    onTextChange: o,
    onSelectionChange: i,
    onModeChange: c,
    onSuggestionCreate: d,
    onSuggestionAccept: f,
    onSuggestionReject: h,
    onCommentThreadCreate: b,
    onCommentAdd: v,
    onExport: A,
    emailExportOptions: I,
    className: q = ""
  }, _) => {
    const L = De(null), T = De(null), [H, te] = V(n), [Q, ue] = V(r), [ne, X] = V([]), [Ne, ge] = V(null), [Me, G] = V(!1), P = De({
      onTextChange: o,
      onSelectionChange: i,
      onModeChange: c,
      onSuggestionCreate: d,
      onSuggestionAccept: f,
      onSuggestionReject: h,
      onCommentThreadCreate: b,
      onCommentAdd: v
    });
    Ft(() => {
      P.current = {
        onTextChange: o,
        onSelectionChange: i,
        onModeChange: c,
        onSuggestionCreate: d,
        onSuggestionAccept: f,
        onSuggestionReject: h,
        onCommentThreadCreate: b,
        onCommentAdd: v
      };
    }), Oe(() => {
      if (!L.current) return;
      const p = L.current.appendChild(
        L.current.ownerDocument.createElement("div")
      ), w = new y(p, {
        theme: "snow",
        placeholder: e,
        readOnly: t,
        modules: {
          toolbar: !1,
          // We use our custom toolbar
          advancedTable: {
            contextMenu: !0,
            resizable: !0
          },
          suggestion: {
            enabled: !0,
            user: { id: l.id, name: l.name },
            onModeChange: (E) => {
              var R, j;
              te(E), (j = (R = P.current).onModeChange) == null || j.call(R, E);
            },
            onSuggestionCreate: (E) => {
              var R, j;
              (j = (R = P.current).onSuggestionCreate) == null || j.call(R, E);
            },
            onSuggestionAccept: (E) => {
              var R, j;
              (j = (R = P.current).onSuggestionAccept) == null || j.call(R, E);
            },
            onSuggestionReject: (E) => {
              var R, j;
              (j = (R = P.current).onSuggestionReject) == null || j.call(R, E);
            }
          },
          comment: {
            enabled: !0,
            user: { id: l.id, name: l.name },
            onThreadCreate: (E) => {
              var R, j;
              X((U) => [...U, E]), ge(E.id), (j = (R = P.current).onCommentThreadCreate) == null || j.call(R, E);
            },
            onCommentAdd: (E) => {
              var R, j;
              X(
                (U) => U.map(
                  ($) => $.id === E.threadId ? { ...$, comments: [...$.comments, E] } : $
                )
              ), (j = (R = P.current).onCommentAdd) == null || j.call(R, E);
            },
            onActiveThreadChange: (E) => {
              ge(E);
            }
          },
          clipboard: {
            enabled: !0,
            stripImages: !1,
            convertImagesToPlaceholder: !0
          },
          history: {
            delay: 1e3,
            maxStack: 100,
            userOnly: !0
          }
        }
      });
      T.current = w, m && (typeof m == "string" ? w.clipboard.dangerouslyPasteHTML(m) : w.setContents(m), w.history.clear());
      const D = w.getModule("suggestion");
      return D && D.setMode(n), w.on("text-change", (E, R, j) => {
        var U, $;
        ($ = (U = P.current).onTextChange) == null || $.call(U, E, R, j);
      }), w.on("selection-change", (E, R, j) => {
        var U, $;
        ($ = (U = P.current).onSelectionChange) == null || $.call(U, E, R, j);
      }), G(!0), () => {
        T.current = null, L.current.innerHTML = "";
      };
    }, []), Oe(() => {
      if (!T.current) return;
      const p = T.current.getModule("suggestion");
      p && p.setUser({ id: l.id, name: l.name });
      const w = T.current.getModule("comment");
      w && w.setUser({ id: l.id, name: l.name });
    }, [l]), Oe(() => {
      var p;
      (p = T.current) == null || p.enable(!t);
    }, [t]);
    const K = Y((p) => {
      if (!T.current) return;
      const w = T.current.getModule("suggestion");
      w && (w.setMode(p), te(p), c == null || c(p));
    }, [c]), pe = Y(() => {
      if (!T.current) return;
      const p = T.current.getSemanticHTML(), w = me(p, I);
      A == null || A(w), navigator.clipboard.writeText(w).then(() => {
        console.log("Email HTML copied to clipboard");
      }).catch(console.error);
    }, [I, A]), be = Y(() => {
    }, []), xe = Y((p) => {
      if (!T.current) return;
      const w = T.current.getModule("comment");
      w && w.setActiveThread(p);
    }, []), ve = Y((p, w) => {
      if (!T.current) return;
      const D = T.current.getModule("comment");
      if (D) {
        const E = D.addCommentToThread(p, w);
        E && X(
          (R) => R.map(
            (j) => j.id === p ? { ...j, comments: [...j.comments, E] } : j
          )
        );
      }
    }, []), we = Y((p) => {
      if (!T.current) return;
      const w = T.current.getModule("comment");
      w && (w.resolveThread(p), X(
        (D) => D.map(
          (E) => E.id === p ? { ...E, resolved: !0 } : E
        )
      ));
    }, []), ye = Y((p) => {
      if (!T.current) return;
      const w = T.current.getModule("comment");
      w && (w.deleteThread(p), X((D) => D.filter((E) => E.id !== p)));
    }, []);
    return Ut(_, () => ({
      getQuill: () => T.current,
      getContents: () => {
        var p;
        return ((p = T.current) == null ? void 0 : p.getContents()) || new $t();
      },
      getHTML: () => {
        var p;
        return ((p = T.current) == null ? void 0 : p.getSemanticHTML()) || "";
      },
      getEmailHTML: (p) => {
        var D;
        const w = ((D = T.current) == null ? void 0 : D.getSemanticHTML()) || "";
        return me(w, { ...I, ...p });
      },
      getText: () => {
        var p;
        return ((p = T.current) == null ? void 0 : p.getText()) || "";
      },
      setContents: (p) => {
        var w;
        (w = T.current) == null || w.setContents(p);
      },
      insertText: (p, w, D) => {
        var E, R;
        D ? (E = T.current) == null || E.insertText(p, w, D) : (R = T.current) == null || R.insertText(p, w);
      },
      format: (p, w) => {
        var D;
        (D = T.current) == null || D.format(p, w);
      },
      getMode: () => H,
      setMode: (p) => {
        K(p);
      },
      getCommentThreads: () => ne,
      getSuggestions: () => {
        var w;
        const p = (w = T.current) == null ? void 0 : w.getModule("suggestion");
        return (p == null ? void 0 : p.getSuggestions()) || [];
      },
      acceptAllSuggestions: () => {
        var w;
        const p = (w = T.current) == null ? void 0 : w.getModule("suggestion");
        p == null || p.acceptAllSuggestions();
      },
      rejectAllSuggestions: () => {
        var w;
        const p = (w = T.current) == null ? void 0 : w.getModule("suggestion");
        p == null || p.rejectAllSuggestions();
      },
      focus: () => {
        var p;
        (p = T.current) == null || p.focus();
      },
      blur: () => {
        var p;
        (p = T.current) == null || p.blur();
      }
    }), [H, ne, I, K]), /* @__PURE__ */ a.jsxs("div", { className: `banking-editor-container ${q}`, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "banking-editor-main", children: [
        /* @__PURE__ */ a.jsx(
          Yt,
          {
            quillRef: T,
            mode: H,
            onModeChange: K,
            onInsertTable: be,
            onExportEmail: pe,
            showComments: Q,
            onToggleComments: () => ue((p) => !p)
          }
        ),
        /* @__PURE__ */ a.jsx("div", { className: "banking-editor-content", children: /* @__PURE__ */ a.jsx("div", { ref: L }) })
      ] }),
      Q && /* @__PURE__ */ a.jsx(
        Gt,
        {
          threads: ne,
          activeThreadId: Ne,
          currentUser: { id: l.id, name: l.name },
          onThreadClick: xe,
          onAddComment: ve,
          onResolveThread: we,
          onDeleteThread: ye
        }
      )
    ] });
  }
);
gn.displayName = "BankingEditor";
export {
  le as AdvancedTableBody,
  z as AdvancedTableCell,
  oe as AdvancedTableContainer,
  ut as AdvancedTableModule,
  Z as AdvancedTableRow,
  gn as BankingEditor,
  We as CleanPasteModule,
  $e as CommentHighlight,
  ze as CommentModule,
  Gt as CommentSidebar,
  An as Delta,
  Sn as Quill,
  Fe as SuggestionDelete,
  _e as SuggestionInsert,
  Ue as SuggestionModule,
  Yt as Toolbar,
  me as convertToEmailHTML,
  Cn as copyEmailHTMLToClipboard,
  gn as default,
  wn as deltaToEmailHTML,
  yn as getCleanHTML,
  Jt as registerAdvancedTable,
  nn as registerCommentFormat,
  Qt as registerSuggestionFormats
};
