import { _trafficSummary } from "./index-mrgu-1-6-3-20261125.js";
import { backToOverview } from "./cfsm-adapter.js";
import { _virtualizationInfo, _integratedGpuInfo } from "./index-mrgu-1-6-3-20261125.js";
import { _dataNumber, _bytes, _rate, _stamp, _clock, _lastSeen, _OfflineLabel, _useTrafficStats, _quotaUsed } from "./index-mrgu-1-6-3-20261125.js";
import { C as e, D as t, E as n, O as r, S as i, T as a, _ as o, a as s, b as c, c as l, d as u, f as d, g as f, h as p, i as m, l as h, m as g, n as ee, o as te, p as _, r as v, s as ne, t as re, u as y, v as ie, w as b, x, y as ae } from "./index-mrgu-1-6-3-20261125.js";
var S = n(`copy`, [[`rect`, { width: `14`, height: `14`, x: `8`, y: `8`, rx: `2`, ry: `2`, key: `17jyea` }], [`path`, { d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`, key: `zix9uf` }]]), C = r(t(), 1), w = e(), T = (e2) => e2.value !== null && e2.value !== void 0 && Number.isFinite(Number(e2.value)), E = 640;
function D({ active: e2, payload: t2, label: n2, format: r2, trailing: i2, worstFirst: a2, capNarrow: o2, keepEmpty: s2, emptyText: c2, sortKey: l2 }) {
  if (!e2 || !t2?.length) return null;
  let u2 = t2.filter((e3) => T(e3) || (s2?.(e3) ?? false));
  if (!u2.length) return null;
  let d2 = l2 ?? ((e3) => Number(e3.value)), f2 = a2 ? [...u2].sort((e3, t3) => d2(t3) - d2(e3)) : u2, p2 = typeof window < `u` && window.innerWidth < E, m2 = p2 && o2 ? f2.slice(0, o2) : f2;
  return (0, w.jsxs)(`div`, { className: `pointer-events-none max-w-[70vw] rounded-lg border bg-popover px-2 py-1.5 text-[11px] leading-tight shadow-md`, children: [(0, w.jsx)(`div`, { className: `mb-1 text-muted-foreground`, children: new Date(Number(n2)).toLocaleString(`zh-CN`) }), (0, w.jsx)(`ul`, { className: `space-y-px`, children: m2.map((e3) => (0, w.jsxs)(`li`, { className: `flex items-center gap-1.5 whitespace-nowrap`, children: [(0, w.jsx)(`span`, { className: `size-1.5 shrink-0 rounded-full`, style: { background: e3.color } }), (0, w.jsx)(`span`, { children: e3.name }), T(e3) ? (0, w.jsx)(`span`, { className: `tnum ml-auto pl-2 font-medium`, children: r2(Number(e3.value)) }) : (0, w.jsx)(`span`, { className: `ml-auto pl-2 text-muted-foreground`, children: c2 ?? `\u2014` }), i2?.(e3)] }, String(e3.dataKey))) }), p2 && o2 && f2.length > m2.length && (0, w.jsxs)(`div`, { className: `mt-1 text-muted-foreground`, children: [`\u53E6\u6709 `, f2.length - m2.length, ` \u6761`] })] });
}
var O = (e2) => Number(e2.payload?.[`l${String(e2.dataKey ?? ``).slice(1)}`] ?? 0);
function k({ active: e2, label: t2, rowByTs: n2, probes: r2, smooth: i2, style: a2 }) {
  if (!e2) return null;
  let o2 = n2.get(Number(t2));
  if (!o2) return null;
  let s2 = r2.map((e3) => {
    let t3 = `${i2 ? `s` : `t`}${e3.id}`;
    return { dataKey: t3, name: e3.name, color: a2(e3.id).stroke, value: o2[t3] ?? null, payload: o2 };
  });
  return (0, w.jsx)(D, { active: true, label: t2, payload: s2, worstFirst: true, capNarrow: 5, format: (e3) => `${e3} ms`, sortKey: (e3) => e3.value == null ? 2 ** 53 - 1 : Number(e3.value), keepEmpty: (e3) => O(e3) > 0, emptyText: `\u65E0\u54CD\u5E94`, trailing: (e3) => {
    let t3 = O(e3);
    return t3 > 0 ? (0, w.jsxs)(`span`, { className: `tnum pl-1 text-muted-foreground`, children: [`\u4E22 `, t3, `%`] }) : null;
  } });
}
var A = 68, j = 8, M = 6, N = 24, oe = 11, P = 6.2, F = (e2) => typeof e2 == `number` && Number.isFinite(e2) ? e2 : null;
function I(e2, t2) {
  let n2 = 1 / 0, r2 = -1 / 0;
  for (let i2 of e2) for (let e3 of t2) {
    let t3 = i2[e3], a2 = Array.isArray(t3) ? t3 : [t3];
    for (let e4 of a2) {
      let t4 = F(e4);
      t4 !== null && (t4 < n2 && (n2 = t4), t4 > r2 && (r2 = t4));
    }
  }
  return n2 === 1 / 0 ? null : [n2, r2];
}
function L(e2, t2, n2 = 4) {
  if (!(t2 > e2)) {
    let n3 = Math.abs(t2) > 1 ? Math.abs(t2) * 0.1 : 1;
    e2 -= n3, t2 += n3;
  }
  let r2 = (t2 - e2) / n2, i2 = 10 ** Math.floor(Math.log10(Math.max(r2, Number.MIN_VALUE))), a2 = [1, 2, 2.5, 5, 10].map((e3) => e3 * i2).find((e3) => e3 >= r2) ?? r2, o2 = Math.floor(e2 / a2) * a2, s2 = Math.ceil(t2 / a2) * a2, c2 = [];
  for (let e3 = o2; e3 <= s2 + a2 / 2; e3 += a2) c2.push(Math.round(e3 * 1e6) / 1e6);
  return { lo: o2, hi: s2, ticks: c2 };
}
var R = 1, se = (e2) => Math.max(1e3, e2 * 2);
function z({ rows: e2, series: t2, hours: n2, top: r2 = 0, unit: i2 = ``, format: a2, yFormat: s2, label: c2, domain: l2 = `zero`, left: u2 = A, wheelZoom: f2, renderTooltip: m2 }) {
  let _dashboardCharts = (0, C.useContext)(_DashboardContext);
  let h2 = (0, C.useRef)(null), g2 = (0, C.useRef)(null), [ee2, te2] = (0, C.useState)({ w: 0, h: 0 }), [_2, v2] = (0, C.useState)(null), [ne2, re2] = (0, C.useState)(null), [y2, ie2] = (0, C.useState)(0), b2 = (0, C.useRef)(null), [S2, T2] = (0, C.useState)(null), E2 = (0, C.useId)().replace(/[^a-zA-Z0-9_-]/g, ``);
  (0, C.useEffect)(() => {
    T2(null);
  }, [n2]), (0, C.useLayoutEffect)(() => {
    let e3 = g2.current?.offsetHeight ?? 0;
    e3 && e3 !== y2 && ie2(e3);
  }, [_2, y2]), (0, C.useLayoutEffect)(() => {
    let e3 = h2.current;
    if (!e3) return;
    let t3 = () => te2({ w: e3.clientWidth, h: e3.clientHeight }), n3 = new ResizeObserver(t3);
    return n3.observe(e3), t3(), () => n3.disconnect();
  }, []);
  let O2 = e2, k2 = ee2.w, z2 = ee2.h, B2 = Math.max(1, k2 - u2 - j), V2 = Math.max(1, z2 - M - N), H2 = O2.length ? O2[0].ts : 0, U2 = O2.length ? O2[O2.length - 1].ts : 1, ce2 = Math.max(1, U2 - H2), W2 = I(O2, t2.map((e3) => e3.key)), G2 = l2 === `auto` ? L(...W2 ?? [0, 1]) : { lo: 0, hi: r2 > 0 ? r2 : 1, ticks: o(r2) }, K2 = S2 ? { lo: S2.lo, hi: S2.hi, ticks: p(S2.lo, S2.hi) } : G2, le2 = Math.max(1e-9, K2.hi - K2.lo), q2 = (e3) => u2 + (e3 - H2) / ce2 * B2, J2 = (e3) => M + V2 - (e3 - K2.lo) / le2 * V2, Y2 = (0, C.useRef)({ lo: 0, hi: 0, plotH: 0, dataHi: 0 });
  (0, C.useLayoutEffect)(() => {
    Y2.current = { lo: K2.lo, hi: K2.hi, plotH: V2, dataHi: W2?.[1] ?? 0 };
  }), (0, C.useEffect)(() => {
    let e3 = h2.current;
    if (!e3 || !f2 || l2 !== `auto`) return;
    let t3 = (t4) => {
      let n3 = Y2.current;
      if (n3.plotH <= 0) return;
      t4.preventDefault();
      let r3 = t4.deltaY;
      t4.deltaMode === 1 ? r3 *= 16 : t4.deltaMode === 2 && (r3 *= 100), r3 = Math.max(-240, Math.min(240, r3));
      let i3 = Math.exp(r3 * 15e-4), a3 = e3.getBoundingClientRect(), o2 = Math.min(Math.max((t4.clientY - a3.top - M) / n3.plotH, 0), 1), s3 = n3.hi - o2 * (n3.hi - n3.lo), c3 = Math.min(R, Math.max((W2 ? W2[1] - W2[0] : 0) * 0.25, 1e-9));
      T2(x({ lo: n3.lo, hi: n3.hi, anchor: s3, ratio: o2, factor: i3, floor: c3, cap: se(n3.dataHi) }));
    };
    return e3.addEventListener(`wheel`, t3, { passive: false }), () => e3.removeEventListener(`wheel`, t3);
  }, [f2, l2]);
  let ue2 = (() => {
    let e3 = K2.ticks;
    if (e3.length < 2) return 1;
    let t3 = Math.abs(e3[1] - e3[0]);
    for (let e4 = 0; e4 <= 3; e4++) if (Math.abs(Math.round(t3 * 10 ** e4) / 10 ** e4 - t3) < t3 * 1e-9) return e4;
    return 3;
  })(), X = s2 ?? ((e3) => String(Math.round(e3 * 10 ** ue2) / 10 ** ue2)), Z = O2.length > 1 ? ae(H2, U2).filter((e3) => e3 >= H2 && e3 <= U2) : [], Q = d(n2), de = [], fe = -1 / 0;
  for (let e3 of Z) {
    let t3 = Q(e3).length * P / 2, n3 = q2(e3);
    n3 - t3 < fe + 6 || (de.push(e3), fe = n3 + t3);
  }
  let pe = (e3) => _dashboardCharts ? _dashLine(O2, e3, q2, J2, _dashboardCharts) : ((e4) => {
    let t3 = ``, n3 = false;
    for (let r3 of O2) {
      let i3 = F(r3[e4.key]);
      if (i3 === null) {
        n3 = false;
        continue;
      }
      t3 += `${n3 ? `L` : `M`}${q2(r3.ts).toFixed(1)},${J2(i3).toFixed(1)}`, n3 = true;
    }
    return t3;
  })(e3), me = (e3) => _dashboardCharts ? _dashAreas(O2, e3, q2, J2, M + V2, _dashboardCharts) : ((e4) => {
    let t3 = [], n3 = [], r3 = () => {
      if (n3.length < 2) {
        n3 = [];
        return;
      }
      let e5 = M + V2;
      t3.push(`M${n3[0].x.toFixed(1)},${e5.toFixed(1)}` + n3.map((e6) => `L${e6.x.toFixed(1)},${e6.y.toFixed(1)}`).join(``) + `L${n3[n3.length - 1].x.toFixed(1)},${e5.toFixed(1)}Z`), n3 = [];
    };
    for (let t4 of O2) {
      let i3 = F(t4[e4.key]);
      if (i3 === null) {
        r3();
        continue;
      }
      n3.push({ x: q2(t4.ts), y: J2(i3) });
    }
    return r3(), t3;
  })(e3), he = (e3) => {
    let t3 = [], n3 = [], r3 = () => {
      if (n3.length < 2) {
        n3 = [];
        return;
      }
      let e4 = n3.map((e5) => `${e5.x.toFixed(1)},${J2(e5.hi).toFixed(1)}`).join(`L`), r4 = [...n3].reverse().map((e5) => `${e5.x.toFixed(1)},${J2(e5.lo).toFixed(1)}`).join(`L`);
      t3.push(`M${e4}L${r4}Z`), n3 = [];
    };
    for (let t4 of O2) {
      let i3 = t4[e3.key], a3 = F(Array.isArray(i3) ? i3[0] : null), o2 = F(Array.isArray(i3) ? i3[1] : null);
      if (a3 === null || o2 === null) {
        r3();
        continue;
      }
      n3.push({ x: q2(t4.ts), lo: a3, hi: o2 });
    }
    return r3(), t3;
  }, ge = (e3, t3) => {
    let n3 = t3.getBoundingClientRect(), r3 = (e3 - n3.left) / Math.max(1, n3.width);
    return Math.min(O2.length - 1, Math.max(0, Math.round(r3 * (O2.length - 1))));
  }, $ = _2 === null ? null : O2[Math.min(Math.max(_2, 0), O2.length - 1)], _e = $ ? t2.map((e3) => ({ dataKey: e3.key, name: e3.name, color: e3.color, value: F(Array.isArray($[e3.key]) ? null : $[e3.key]), payload: $ })) : [], ve = S2 !== null;
  return (0, w.jsxs)(`div`, { ref: h2, "data-chart": ``, className: `relative h-full w-full select-none`, children: [k2 > 0 && z2 > 0 && (0, w.jsxs)(`svg`, { width: k2, height: z2, role: `img`, "aria-label": c2, className: `overflow-visible`, children: [(0, w.jsxs)(`defs`, { children: [(0, w.jsx)(`clipPath`, { id: E2, children: (0, w.jsx)(`rect`, { x: u2, y: M, width: B2, height: V2 }) }), _dashboardCharts && (0, w.jsx)(_DashGradients, { id: E2, series: t2 })] }), K2.ticks.map((e3) => (0, w.jsx)(`line`, { x1: u2, x2: u2 + B2, y1: J2(e3), y2: J2(e3), className: `stroke-border`, strokeDasharray: `3 3`, strokeWidth: 1, shapeRendering: `crispEdges` }, `g${e3}`)), K2.ticks.map((e3) => (0, w.jsx)(`text`, { x: u2 - 6, y: Math.min(Math.max(J2(e3), 14), M + V2 - 8), textAnchor: `end`, dominantBaseline: `middle`, fontSize: oe, fill: `currentColor`, children: `${X(e3)}${i2}` }, `y${e3}`)), de.map((e3) => (0, w.jsx)(`text`, { x: q2(e3), y: M + V2 + 14, textAnchor: `middle`, fontSize: oe, fill: `currentColor`, children: Q(e3) }, `x${e3}`)), (0, w.jsxs)(`g`, { clipPath: `url(#${E2})`, children: [t2.map((e3) => e3.band ? he(e3).map((t3, n3) => (0, w.jsx)(`path`, { d: t3, fill: e3.color, fillOpacity: 0.16, stroke: `none` }, `b${e3.key}${n3}`)) : null), t2.map((e3) => (_dashboardCharts ? !e3.band && e3.area !== false : e3.area) ? me(e3).map((t3, n3) => (0, w.jsx)(`path`, { d: t3, fill: _dashboardCharts ? `url(#${_dashGradientId(E2, e3.key)})` : e3.color, fillOpacity: _dashboardCharts ? 1 : 0.15, stroke: `none` }, `a${e3.key}${n3}`)) : null), t2.filter((e3) => !e3.band).map((e3) => (0, w.jsx)(`path`, { d: pe(e3), fill: `none`, stroke: e3.color, strokeWidth: _dashboardCharts ? 2 : 1.5, strokeDasharray: e3.dash, strokeLinejoin: `round`, strokeLinecap: `round` }, `l${e3.key}`)), _dashboardCharts && (0, w.jsx)(_DashPeak, { rows: O2, series: t2, x: q2, y: J2 })] }), $ && (0, w.jsx)(`line`, { x1: q2($.ts), x2: q2($.ts), y1: M, y2: M + V2, className: `stroke-border`, strokeWidth: 1 }), (0, w.jsx)(`rect`, { x: u2, y: M, width: B2, height: V2, fill: `transparent`, style: { touchAction: `pan-y` }, onMouseMove: (e3) => {
    if (O2.length === 0) return;
    v2(ge(e3.clientX, e3.currentTarget));
    let t3 = e3.currentTarget.getBoundingClientRect();
    re2(Math.min(Math.max(e3.clientY - t3.top, 0), t3.height));
  }, onMouseLeave: () => {
    v2(null), re2(null);
  }, onPointerDown: (e3) => {
    if (!(!f2 || e3.button !== 0 || V2 <= 0)) {
      try {
        e3.currentTarget.setPointerCapture(e3.pointerId);
      } catch {
      }
      b2.current = { y0: e3.clientY, lo: K2.lo, hi: K2.hi, moved: false };
    }
  }, onPointerMove: (e3) => {
    let t3 = b2.current;
    if (!t3) return;
    if (!(e3.buttons & 1)) {
      b2.current = null;
      return;
    }
    let n3 = e3.clientY - t3.y0;
    if (!t3.moved && Math.abs(n3) < 3) return;
    t3.moved = true;
    let r3 = t3.hi - t3.lo, i3 = n3 / V2 * r3, a3 = Math.max(se(W2?.[1] ?? 0), t3.hi);
    i3 = Math.min(Math.max(i3, -t3.lo), a3 - t3.hi), T2({ lo: t3.lo + i3, hi: t3.hi + i3 });
  }, onPointerCancel: () => {
    b2.current = null;
  }, onPointerUp: () => {
    b2.current = null;
  }, onDoubleClick: () => {
    T2(null);
  } })] }), ve && (0, w.jsx)(`button`, { type: `button`, onClick: () => T2(null), title: `\u91CD\u7F6E\u7F29\u653E\uFF08\u53CC\u51FB\u56FE\u8868\u540C\u6548\uFF09`, className: `tap tap-y-6 absolute top-0 right-1 rounded-md border bg-card px-1.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground`, children: `\u91CD\u7F6E` }), $ && (0, w.jsx)(`div`, { ref: g2, className: `pointer-events-none absolute z-30`, style: { top: Math.min(Math.max((ne2 ?? V2 / 2) - y2 / 2 + M, M), Math.max(M, M + V2 - y2)), ...q2($.ts) > u2 + B2 - 150 ? { right: k2 - q2($.ts) + 8 } : { left: q2($.ts) + 8 } }, children: m2 ? m2($) : (0, w.jsx)(D, { active: true, label: $.ts, payload: _e, format: a2 ?? ((e3) => String(e3)) }) })] });
}
var B = [{ hours: 1, label: `1 \u5C0F\u65F6` }, { hours: 6, label: `6 \u5C0F\u65F6` }, { hours: 24, label: `24 \u5C0F\u65F6` }], V = [7, 30];
function H(e2) {
  let t2 = Math.min(365, Math.max(1, typeof e2 == `number` && Number.isFinite(e2) ? Math.floor(e2) : 7)) * 24, n2 = [...B];
  for (let e3 of V) e3 * 24 < t2 && !n2.some((t3) => t3.hours === e3 * 24) && n2.push({ hours: e3 * 24, label: `${e3} \u5929` });
  return t2 > 24 && !n2.some((e3) => e3.hours === t2) && n2.push({ hours: t2, label: `${t2 / 24} \u5929` }), n2;
}
var U = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((e2) => `var(--chart-${e2})`), ce = [...U.map((e2) => ({ stroke: e2, dash: void 0 })), ...U.map((e2) => ({ stroke: e2, dash: `6 3` }))], W = [{ key: `resources`, label: `\u8D44\u6E90` }, { key: `latency`, label: `\u7F51\u7EDC\u5EF6\u8FDF` }];
function G({ title: e2, children: t2 }) {
  return (0, C.useContext)(_DashboardContext) ? (0, w.jsxs)("section", { className: "dash-chart-card", children: [(0, w.jsx)("h4", { children: e2 }), (0, w.jsx)("div", { className: "dash-chart-body", children: t2 })] }) : (0, w.jsxs)(`div`, { children: [(0, w.jsx)(`h4`, { className: `mb-2 text-xs font-medium text-muted-foreground`, children: e2 }), (0, w.jsx)(`div`, { className: `h-40 w-full text-muted-foreground`, children: t2 })] });
}
function K({ active: e2, onClick: t2, children: n2 }) {
  return (0, w.jsx)(`button`, { onClick: t2, className: `tap tap-y-6 rounded-md px-2.5 py-1 text-xs transition-colors ${e2 ? `bg-primary text-primary-foreground` : `text-muted-foreground hover:bg-muted`}`, children: n2 });
}
function le(e2) {
  let t2 = 1 / 0;
  for (let n2 = 1; n2 < e2.length; n2++) t2 = Math.min(t2, e2[n2].ts - e2[n2 - 1].ts);
  return Math.min(15, Math.max(3, Math.round(420 / t2) | 1));
}
function q(e2) {
  if (e2.online) return e2.metrics ? c(e2.metrics.uptime) : `\u2014`;
  if (!m(e2)) return `\u672A\u63A5\u5165`;
  let t2 = s(e2);
  return t2 >= 60 ? `\u79BB\u7EBF ${c(t2)}` : `\u79BB\u7EBF`;
}
function J({ label: e2, value: t2 }) {
  return t2 == null || t2 === `` ? null : (0, w.jsxs)(`div`, { className: `min-w-0`, children: [(0, w.jsx)(`dt`, { className: `text-xs text-muted-foreground`, children: e2 }), (0, w.jsx)(`dd`, { className: `truncate text-sm`, children: t2 })] });
}
function _OriginalNodeDetail({ node: e2, embedded: t2 = false, onOpenDetail: n2, historyDays: r2, remarkPlacement: a2, dashboard: _dashboardMode = false, onViewChange: _onDashboardView }) {
  let o2 = ne(e2), s2 = l(a2 ?? `both`) ? o2 : [], c2 = te(e2, a2 ?? `both`) ? o2 : [], [d2, p2] = (0, C.useState)(false), m2 = (0, C.useRef)(null);
  (0, C.useEffect)(() => {
    if (!d2) return;
    let e3 = (e4) => {
      let t4 = e4.target;
      (!(t4 instanceof HTMLElement) || !m2.current?.contains(t4)) && p2(false);
    }, t3 = (e4) => {
      e4.key === `Escape` && p2(false);
    };
    return document.addEventListener(`pointerdown`, e3), document.addEventListener(`keydown`, t3), () => {
      document.removeEventListener(`pointerdown`, e3), document.removeEventListener(`keydown`, t3);
    };
  }, [d2]);
  let [x2, ae2] = (0, C.useState)(t2 || new URLSearchParams(location.search).get(`tab`) === `latency` ? `latency` : `resources`), S2 = (e3) => {
    _onDashboardView?.(e3);
    if (ae2(e3), t2) return;
    let n3 = new URL(location.href);
    e3 === `latency` ? n3.searchParams.set(`tab`, `latency`) : n3.searchParams.delete(`tab`), history.replaceState({}, ``, n3);
  }, [T2, E2] = (0, C.useState)({ resources: 6, latency: 1 }), D2 = H(r2), O2 = { resources: D2, latency: D2 }, A2 = T2[x2], [j2, M2] = (0, C.useState)(false), [N2, oe2] = (0, C.useState)([]), [P2, F2] = (0, C.useState)(null), [I2, L2] = (0, C.useState)(``), [R2, se2] = (0, C.useState)(0);
  (0, C.useEffect)(() => {
    let t3 = true;
    F2(null), L2(``);
    let n3 = Math.round(globalThis.innerWidth * (globalThis.devicePixelRatio || 1)), r3 = x2 === `latency` ? `ping` : `metrics`;
    return i(`/nodes/${e2.id}/metrics?hours=${A2}&points=${n3}&series=${r3}`).then((e3) => {
      t3 && F2(e3);
    }).catch((e3) => {
      t3 && (L2(e3.message || `\u7F51\u7EDC\u9519\u8BEF`), F2({ metrics: [], ping: [], probes: {} }));
    }), () => {
      t3 = false;
    };
  }, [e2.id, A2, x2]);
  let B2 = e2.metrics, V2 = (0, C.useMemo)(() => [...new Set((P2?.ping ?? []).map((e3) => e3.task_id))].map((e3) => {
    let t3 = (P2?.ping ?? []).filter((t4) => t4.task_id === e3), n3 = P2?.loss?.[e3] ?? 0;
    return { id: e3, name: P2?.probes?.[e3] ?? `\u63A2\u6D4B ${e3}`, points: t3, loss: n3 };
  }).filter((e3) => e3.points.length > 0), [P2]), U2 = (0, C.useMemo)(() => (P2?.metrics ?? []).map((e3) => ({ ...e3, ts: e3.ts * 1e3 })), [P2]), Y2 = (0, C.useMemo)(() => {
    let e3 = (e4) => U2.reduce((t4, n3) => Math.max(t4, e4(n3)), 0), t3 = y(e3((e4) => Math.max(e4.tcp ?? 0, e4.udp ?? 0)), 4, 10);
    return { cpu: y(e3((e4) => e4.cpu), 4, 10, 100), rate: y(e3((e4) => Math.max(e4.net_rx, e4.net_tx)), 1024, 1024), conn: t3 + (4 - t3 % 4) % 4 };
  }, [U2]), X = (0, C.useMemo)(() => V2.filter((e3) => !N2.includes(e3.id)), [V2, N2]), Z = (e3) => ce[V2.findIndex((t3) => t3.id === e3) % ce.length], Q = (0, C.useMemo)(() => {
    let e3 = /* @__PURE__ */ new Map();
    for (let t3 of V2) {
      let n3 = le(t3.points), r3 = g(t3.points.map((e4) => e4.latency), n3), i2 = g(t3.points.map((e4) => e4.band?.[0] ?? e4.latency), n3), a3 = g(t3.points.map((e4) => e4.band?.[1] ?? e4.latency), n3);
      t3.points.forEach((n4, o3) => {
        let s3 = e3.get(n4.ts) ?? { ts: n4.ts * 1e3 };
        s3[`t${t3.id}`] = n4.latency, s3[`s${t3.id}`] = r3[o3], s3[`l${t3.id}`] = n4.loss ?? 0, s3[`b${t3.id}`] = n4.band ?? (n4.latency === null ? null : [n4.latency, n4.latency]);
        let [c3, l2] = [i2[o3], a3[o3]];
        s3[`c${t3.id}`] = c3 === null || l2 === null ? null : [Math.min(c3, l2, r3[o3] ?? c3), Math.max(c3, l2, r3[o3] ?? l2)], e3.set(n4.ts, s3);
      });
    }
    return [...e3.values()].sort((e4, t3) => e4.ts - t3.ts);
  }, [V2]), de = (0, C.useMemo)(() => new Map(Q.map((e3) => [e3.ts, e3])), [Q]);
  return (0, w.jsxs)(`div`, { className: _dashboardMode ? `dash-history` : `space-y-4`, children: [!t2 && !_dashboardMode && (0, w.jsxs)(w.Fragment, { children: [(0, w.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, w.jsx)(ee, { node: e2 }), (0, w.jsx)(`h2`, { className: `truncate text-lg font-medium`, children: e2.name }), (0, w.jsx)(ue, { name: e2.name })] }), (0, w.jsxs)(`dl`, { className: `grid gap-x-6 gap-y-3 md:grid-cols-2 lg:grid-cols-3`, children: [(0, w.jsx)(J, { label: `\u7CFB\u7EDF`, value: [f(e2.os), e2.kernel].filter(Boolean).join(` \xB7 `) }), (0, w.jsx)(J, { label: `\u67B6\u6784`, value: [e2.arch, e2.virt === `none` ? `` : e2.virt, B2 ? `${B2.procs} \u8FDB\u7A0B` : ``].filter(Boolean).join(` \xB7 `) }), (0, w.jsx)(J, { label: `TCP / UDP \u8FDE\u63A5`, value: B2 ? `${B2.tcp} / ${B2.udp}` : null }), (0, w.jsx)(J, { label: `CPU`, value: e2.cpu_name ? `${_(e2.cpu_name)} \xD7 ${e2.cpu_cores}` : `${e2.cpu_cores} \u6838` }), (0, w.jsx)(J, { label: `\u5185\u5B58 / \u786C\u76D8`, value: `${u(e2.mem_total)} / ${u(e2.disk_total)}` }), (0, w.jsx)(J, { label: `本期流量`, value: `\u2193 ${u(e2.day_rx)} \xB7 \u2191 ${u(e2.day_tx)}` }), (0, w.jsx)(J, { label: `\u5728\u7EBF\u65F6\u95F4`, value: q(e2) })] }), c2.length > 0 && (0, w.jsx)(`div`, { "data-remark-block": true, className: `flex min-w-0 flex-wrap items-center gap-1`, children: (0, w.jsx)(v, { chips: c2 }) })] }), (0, w.jsxs)(`div`, { className: _dashboardMode ? `dash-controls` : t2 ? `space-y-2` : `space-y-2 border-t pt-4`, children: [!t2 && (0, w.jsx)(`div`, { className: `flex gap-1`, children: W.map((e3) => (0, w.jsx)(K, { active: x2 === e3.key, onClick: () => S2(e3.key), children: _dashboardMode && e3.key === `resources` ? `\u8D44\u6E90\u76D1\u63A7` : e3.label }, e3.key)) }), (0, w.jsxs)(`div`, { className: `flex flex-wrap items-center gap-x-4 gap-y-2`, children: [(0, w.jsx)(`div`, { className: `flex gap-1`, children: O2[x2].map((e3) => (0, w.jsx)(K, { active: A2 === e3.hours, onClick: () => E2((t3) => ({ ...t3, [x2]: e3.hours })), children: e3.label }, e3.hours)) }), x2 === `latency` && (0, w.jsxs)(`label`, { className: `flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground`, children: [(0, w.jsx)(`input`, { type: `checkbox`, checked: j2, onChange: (e3) => M2(e3.target.checked), className: `accent-foreground` }), `\u524A\u5CF0`] }), t2 && (s2.length > 0 || n2) && (0, w.jsxs)(`span`, { className: `ml-auto flex min-w-0 flex-1 items-center justify-end gap-x-4 gap-y-1`, children: [s2.length > 0 && (0, w.jsxs)(w.Fragment, { children: [(0, w.jsx)(`span`, { "data-note-strip": true, className: `hidden min-w-0 flex-1 items-center justify-end gap-1 overflow-hidden sm:flex`, children: (0, w.jsx)(v, { chips: s2 }) }), (0, w.jsxs)(`span`, { ref: m2, className: `relative inline-flex items-center sm:hidden`, onPointerEnter: () => p2(true), onPointerLeave: () => p2(false), children: [(0, w.jsx)(`button`, { "data-note-popover": true, "aria-expanded": d2, "aria-label": `\u5907\u6CE8\uFF1A${s2.map((e3) => e3.text).join(`\u3001`)}`, onClick: (e3) => {
    e3.stopPropagation(), p2((e4) => !e4);
  }, onKeyDown: (e3) => {
    (e3.key === `Enter` || e3.key === ` `) && e3.stopPropagation();
  }, className: `inline-flex text-muted-foreground transition-colors hover:text-foreground`, children: (0, w.jsx)(b, { className: `size-3.5` }) }), d2 && (0, w.jsx)(`span`, { "data-note-panel": true, role: `tooltip`, className: `absolute top-5 right-0 z-20 flex w-max max-w-[16rem] flex-wrap gap-1 rounded-md border bg-card px-2 py-1.5 shadow-md`, children: (0, w.jsx)(v, { chips: s2 }) })] })] }), n2 && (0, w.jsx)(`button`, { onClick: n2, className: `text-xs text-muted-foreground transition-colors hover:text-foreground`, children: `\u5B8C\u6574\u8BE6\u60C5 \u203A` })] })] })] }), P2 ? I2 ? (0, w.jsxs)(`p`, { className: `py-8 text-center text-sm text-destructive`, role: `alert`, children: [`\u8BFB\u53D6\u5386\u53F2\u6570\u636E\u5931\u8D25\uFF1A`, I2] }) : x2 === `latency` ? V2.length === 0 ? (0, w.jsx)(`p`, { className: `py-8 text-center text-sm text-muted-foreground`, children: `\u8FD9\u6BB5\u65F6\u95F4\u6CA1\u6709\u5EF6\u8FDF\u6570\u636E` }) : (0, w.jsxs)(`div`, { ref: (e3) => {
    e3 && !t2 && !_dashboardMode && se2(e3.getBoundingClientRect().top + scrollY);
  }, style: !t2 && !_dashboardMode && R2 ? { height: `calc(100svh - ${Math.round(R2)}px - 1rem)` } : void 0, className: _dashboardMode ? `dash-ping-card` : t2 ? `flex h-72 flex-col gap-3` : `flex min-h-72 flex-col gap-3`, children: [(0, w.jsx)(`div`, { className: `min-h-0 w-full flex-1 text-muted-foreground`, children: X.length === 0 ? (0, w.jsx)(`p`, { className: `py-8 text-center text-sm`, children: `\u6CA1\u6709\u9009\u4E2D\u4EFB\u4F55\u63A2\u6D4B` }) : (0, w.jsx)(z, { rows: Q, series: [...X.length === 1 ? X.map((e3) => ({ key: `${j2 ? `c` : `b`}${e3.id}`, name: e3.name, color: Z(e3.id).stroke, band: true })) : [], ...X.map((e3) => ({ key: `${j2 ? `s` : `t`}${e3.id}`, name: e3.name, color: Z(e3.id).stroke, dash: Z(e3.id).dash }))], hours: A2, domain: `auto`, unit: `ms`, left: 52, wheelZoom: !t2, label: `\u8282\u70B9\u5EF6\u8FDF\u8D70\u52BF`, renderTooltip: (e3) => (0, w.jsx)(k, { active: true, label: e3.ts, rowByTs: de, probes: X, smooth: j2, style: Z }) }) }), (V2.length > 1 || V2.some((e3) => e3.loss > 0)) && (0, w.jsx)(`div`, { className: `flex flex-wrap items-center justify-center gap-1.5`, children: V2.map((e3) => {
    let t3 = !N2.includes(e3.id);
    return (0, w.jsxs)(`button`, { onClick: () => oe2((n3) => t3 ? [...n3, e3.id] : n3.filter((t4) => t4 !== e3.id)), className: `inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-opacity ${t3 ? `` : `opacity-40`}`, children: [(0, w.jsx)(`svg`, { width: `14`, height: `6`, className: `shrink-0`, "aria-hidden": true, children: (0, w.jsx)(`line`, { x1: `0`, y1: `3`, x2: `14`, y2: `3`, stroke: Z(e3.id).stroke, strokeDasharray: Z(e3.id).dash, strokeWidth: `2` }) }), e3.name, e3.loss > 0 && (0, w.jsxs)(`span`, { className: `tabular-nums opacity-60`, children: [`\u4E22 `, e3.loss < 1 ? `<1` : Math.round(e3.loss), `%`] })] }, e3.id);
  }) })] }) : U2.length === 0 ? (0, w.jsx)(`p`, { className: `py-8 text-center text-sm text-muted-foreground`, children: `\u8FD9\u6BB5\u65F6\u95F4\u6CA1\u6709\u5386\u53F2\u6570\u636E` }) : (0, w.jsxs)(`div`, { className: _dashboardMode ? `dash-chart-grid` : `space-y-5`, children: [(0, w.jsx)(G, { title: `\u7F51\u7EDC\u901F\u7387`, children: (0, w.jsx)(z, { rows: U2, series: [{ key: `net_rx`, name: `\u4E0B\u884C`, color: `var(--ok)` }, { key: `net_tx`, name: `\u4E0A\u884C`, color: `var(--chart-2)` }], hours: A2, top: Y2.rate, unit: `/s`, yFormat: h, format: (e3) => ie(e3), label: `\u7F51\u7EDC\u901F\u7387\u8D70\u52BF` }) }), (0, w.jsx)(G, { title: `TCP / UDP \u8FDE\u63A5`, children: (0, w.jsx)(z, { rows: U2, series: [{ key: `tcp`, name: `TCP`, color: `var(--chart-1)` }, { key: `udp`, name: `UDP`, color: `var(--chart-9)` }], hours: A2, top: Y2.conn, label: `TCP / UDP \u8FDE\u63A5\u6570\u8D70\u52BF` }) }), (0, w.jsx)(G, { title: `CPU`, children: (0, w.jsx)(z, { rows: U2, series: [{ key: `cpu`, name: `CPU`, color: `var(--chart-1)`, area: true }], hours: A2, top: Y2.cpu, unit: `%`, format: (e3) => `${e3.toFixed(1)}%`, label: `CPU \u4F7F\u7528\u7387\u8D70\u52BF` }) }), (0, w.jsx)(G, { title: `\u5185\u5B58 \xB7 ${u(e2.mem_total)}`, children: (0, w.jsx)(z, { rows: U2, series: [{ key: `mem_used`, name: `\u5185\u5B58`, color: `var(--chart-4)`, area: true }], hours: A2, top: e2.mem_total, yFormat: h, format: (e3) => u(e3), label: `\u5185\u5B58\u4F7F\u7528\u91CF\u8D70\u52BF` }) }), (0, w.jsx)(G, { title: `\u786C\u76D8 \xB7 ${u(e2.disk_total)}`, children: (0, w.jsx)(z, { rows: U2, series: [{ key: `disk_used`, name: `\u786C\u76D8`, color: `var(--chart-3)`, area: true }], hours: A2, top: e2.disk_total, yFormat: h, format: (e3) => u(e3), label: `\u786C\u76D8\u4F7F\u7528\u91CF\u8D70\u52BF` }) })] }) : (0, w.jsx)(re, { className: `h-40 w-full` })] });
}
function ue({ name: e2 }) {
  let [t2, n2] = (0, C.useState)(`idle`), r2 = (0, C.useRef)(void 0);
  return (0, C.useEffect)(() => () => window.clearTimeout(r2.current), []), (0, w.jsx)(`button`, { type: `button`, "data-copy-name": ``, className: `tap tap-y-6 grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground`, onClick: async () => {
    let t3 = false;
    try {
      await navigator.clipboard.writeText(e2), t3 = true;
    } catch {
      t3 = false;
    }
    n2(t3 ? `ok` : `fail`), window.clearTimeout(r2.current), r2.current = window.setTimeout(() => n2(`idle`), 1600);
  }, title: t2 === `ok` ? `\u5DF2\u590D\u5236` : t2 === `fail` ? `\u590D\u5236\u5931\u8D25` : `\u590D\u5236\u673A\u5668\u540D`, "aria-label": `\u590D\u5236\u673A\u5668\u540D`, children: t2 === `ok` ? (0, w.jsx)(a, { className: `size-3.5` }) : (0, w.jsx)(S, { className: `size-3.5` }) });
}
export { Y as NodeDetail };
function _rowText(value) {
  return value === null || value === void 0 || value === "" ? "\u2014" : value;
}
function _rowNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
}
function _rowPercent(used, total) {
  return total > 0 ? Math.min(100, _rowNumber(used) / total * 100) : 0;
}
function _rowDuration(seconds) {
  if (!seconds) return "\u2014";
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds % 86400 / 3600);
  return days ? `${days} \u5929 ${hours} \u5C0F\u65F6` : hours ? `${hours} \u5C0F\u65F6 ${Math.floor(seconds % 3600 / 60)} \u5206` : `${Math.floor(seconds / 60)} \u5206`;
}
function _rowUsage(used, total) {
  return `${u(_rowNumber(used))} / ${u(_rowNumber(total))}\uFF08${_rowPercent(used, total).toFixed(1)}%\uFF09`;
}
function _rowFlow(rx, tx) {
  return `\u2193 ${u(_rowNumber(rx))} \xB7 \u2191 ${u(_rowNumber(tx))}`;
}
function _rowLine(label, value) {
  return w.jsxs("div", { className: "row-fact", children: [
    w.jsx("dt", { children: label }),
    w.jsx("dd", { children: _rowText(value) })
  ] }, label);
}
function _rowCard(title, rows, aside) {
  return w.jsxs("section", { className: "row-info-card", children: [
    w.jsxs("header", { children: [w.jsx("h3", { children: title }), aside] }),
    w.jsx("dl", { children: rows })
  ] }, title);
}
function _RowOverview({ node, onHistory }) {
  const m2 = node.online ? node.metrics : null;
  const rx = _rowNumber(node.month_rx), tx = _rowNumber(node.month_tx);
  const used = typeof node.month_used === "number" ? _rowNumber(node.month_used) : node.traffic_mode === "up" ? tx : node.traffic_mode === "down" ? rx : node.traffic_mode === "max" ? Math.max(rx, tx) : rx + tx;
  const limit = _rowNumber(node.traffic_limit);
  const percent = _rowPercent(used, limit);
  const modes = { up: "\u4EC5\u4E0A\u4F20", down: "\u4EC5\u4E0B\u8F7D", sum: "\u4E0A\u4E0B\u884C\u5408\u8BA1", max: "\u4E0A\u4E0B\u884C\u53D6\u8F83\u5927\u503C" };
  const cycles = { monthly: "\u6708\u4ED8", quarterly: "\u5B63\u4ED8", semiannual: "\u534A\u5E74\u4ED8", yearly: "\u5E74\u4ED8", biennial: "\u4E24\u5E74\u4ED8", triennial: "\u4E09\u5E74\u4ED8", once: "\u4E00\u6B21\u6027" };
  const symbols = { CNY: "\xA5", USD: "$", EUR: "\u20AC", GBP: "\xA3", JPY: "\xA5" };
  const price = node.price > 0 ? `${symbols[node.currency] || ""}${node.price.toFixed(2)}${symbols[node.currency] ? "" : ` ${node.currency || ""}`} / ${cycles[node.billing_cycle] || node.billing_cycle || "\u2014"}` : "\u514D\u8D39";
  let days = typeof node.expires_in === "number" && Number.isFinite(node.expires_in) ? node.expires_in : null;
  if (node.expires_in === void 0 && node.expires_at) {
    const stamp = Date.parse(`${node.expires_at.slice(0, 10)}T00:00:00`);
    if (Number.isFinite(stamp)) days = Math.ceil((stamp - Date.now()) / 864e5);
  }
  const away = typeof node.last_seen_ago === "number" ? Math.max(0, node.last_seen_ago) : node.last_seen ? Math.max(0, Date.now() / 1e3 - node.last_seen) : 0;
  const since = node.month_start ? /* @__PURE__ */ new Date(`${node.month_start.slice(0, 10)}T00:00:00`) : null;
  const billingRows = [_rowLine("\u7EED\u8D39", price), _rowLine("\u5230\u671F", node.expires_at || "\u957F\u671F\u6709\u6548")];
  if (days !== null) billingRows.push(_rowLine("\u5269\u4F59", w.jsx("span", {
    className: days <= 7 ? "row-expiry-urgent" : void 0,
    children: days < 0 ? `\u5DF2\u8FC7\u671F ${-days} \u5929` : days === 0 ? "\u4ECA\u5929\u5230\u671F" : `${days} \u5929`
  })));
  const flowRows = [_rowLine("\u672C\u671F", limit ? _rowUsage(used, limit) : `${u(used)} / \u221E`)];
  if (limit) flowRows.push(w.jsx("div", {
    className: "row-traffic-meter",
    role: "meter",
    "aria-label": "\u672C\u671F\u6D41\u91CF\u4F7F\u7528\u7387",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": percent,
    children: w.jsx("span", { style: { width: `${percent}%` } })
  }, "meter"));
  flowRows.push(_rowLine("本期", _rowFlow(node.day_rx, node.day_tx)));
  flowRows.push(_rowLine("\u7D2F\u8BA1", _rowFlow(node.total_rx, node.total_tx)));
  flowRows.push(_rowLine("\u8BA1\u91CF", [node.traffic_reset_day > 0 && `\u6BCF\u6708 ${node.traffic_reset_day} \u65E5\u91CD\u7F6E`, modes[node.traffic_mode] || node.traffic_mode].filter(Boolean).join(" \xB7 ")));
  return w.jsxs("div", { className: "row-overview", children: [
    _rowCard("\u7CFB\u7EDF\u4FE1\u606F", [
      _rowLine("\u7CFB\u7EDF", node.os),
      _rowLine("\u5185\u6838", node.kernel),
      _rowLine("\u67B6\u6784", [node.arch, node.virt && node.virt !== "none" && node.virt.toUpperCase()].filter(Boolean).join(" \xB7 ")),
      _rowLine("CPU", node.cpu_name ? `${node.cpu_name} \xD7 ${node.cpu_cores}` : `${node.cpu_cores || 0} \u6838`),
      _rowLine(node.online ? "\u5728\u7EBF" : "\u79BB\u7EBF", node.online ? m2 ? _rowDuration(m2.uptime) : "\u7B49\u5F85\u4E0A\u62A5" : node.last_seen ? _rowDuration(away) : "\u5C1A\u672A\u4E0A\u62A5")
    ], w.jsx("div", { className: "row-info-badges", children: [node.group, node.agent_version && `v${node.agent_version}`].filter(Boolean).map((text, i2) => w.jsx("span", { children: text }, i2)) })),
    _rowCard("\u8D44\u6E90\u76D1\u63A7", [
      _rowLine("CPU", m2 ? `${m2.cpu.toFixed(1)}%` : "\u2014"),
      _rowLine("\u5185\u5B58", m2 ? _rowUsage(m2.mem_used, m2.mem_total) : u(_rowNumber(node.mem_total))),
      _rowLine("\u4EA4\u6362", (m2?.swap_total ?? node.swap_total) > 0 ? m2 ? _rowUsage(m2.swap_used, m2.swap_total) : u(_rowNumber(node.swap_total)) : "\u672A\u542F\u7528"),
      _rowLine("\u786C\u76D8", m2 ? _rowUsage(m2.disk_used, m2.disk_total) : u(_rowNumber(node.disk_total))),
      _rowLine("\u8D1F\u8F7D", m2?.load ? m2.load.map((n2) => n2.toFixed(2)).join(" / ") : "\u2014")
    ], onHistory ? w.jsx("button", { type: "button", className: "row-history-link", onClick: onHistory, children: "\u5386\u53F2\u56FE\u8868 \u2197" }) : null),
    _rowCard("\u6D41\u91CF\u7EDF\u8BA1", flowRows, since && Number.isFinite(since.getTime()) ? w.jsx("span", { className: "row-period", children: `${since.getMonth() + 1} \u6708 ${since.getDate()} \u65E5\u8D77` }) : null),
    _rowCard("\u8D26\u671F\u4FE1\u606F", billingRows)
  ] });
}
function _RowDetails(props) {
  const [tab, setTab] = C.useState("latency");
  const nodeId = props.node.id;
  const names = [["latency", "\u7F51\u7EDC\u5EF6\u8FDF"], ["overview", "\u7CFB\u7EDF\u6982\u89C8"]];
  const keys = (event) => {
    const buttons = [...event.currentTarget.querySelectorAll('[role="tab"]')];
    const at = buttons.indexOf(document.activeElement);
    let next;
    if (event.key === "ArrowRight") next = (at + 1) % buttons.length;
    else if (event.key === "ArrowLeft") next = (at + buttons.length - 1) % buttons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else return;
    event.preventDefault();
    setTab(names[next][0]);
    buttons[next].focus();
  };
  return w.jsxs("div", { className: "row-details", "data-row-details": nodeId, children: [
    w.jsx("div", { className: "row-tabs", role: "tablist", "aria-label": "\u5217\u8868\u8282\u70B9\u8BE6\u60C5", onKeyDown: keys, children: names.map(([key, label]) => w.jsx("button", {
      type: "button",
      role: "tab",
      id: `row-${nodeId}-${key}-tab`,
      "aria-controls": `row-${nodeId}-${key}`,
      "aria-selected": tab === key,
      tabIndex: tab === key ? 0 : -1,
      onClick: () => setTab(key),
      children: label
    }, key)) }),
    w.jsx("div", { id: `row-${nodeId}-latency`, role: "tabpanel", "aria-labelledby": `row-${nodeId}-latency-tab`, hidden: tab !== "latency", children: w.jsx(_OriginalNodeDetail, { ...props, onOpenDetail: void 0 }) }),
    w.jsx("div", { id: `row-${nodeId}-overview`, role: "tabpanel", "aria-labelledby": `row-${nodeId}-overview-tab`, hidden: tab !== "overview", children: w.jsx(_RowOverview, { node: props.node, onHistory: props.onOpenDetail }) })
  ] });
}
function Y(props) {
  return w.jsx(props.embedded ? _RowDetails : _StandaloneDashboard, props);
}
const _DashboardContext = C.createContext(false);
function _dashRuns(rows, series, x2, y2) {
  const runs = [];
  let run = [];
  for (const row of rows) {
    const value = row[series.key];
    if (typeof value !== "number" || !Number.isFinite(value)) {
      if (run.length) runs.push(run);
      run = [];
      continue;
    }
    const point = { x: x2(row.ts), y: y2(value) };
    if (run.length && point.x <= run.at(-1).x) continue;
    run.push(point);
  }
  if (run.length) runs.push(run);
  return runs;
}
function _dashSpline(points) {
  if (!points.length) return "";
  let result = `M${points[0].x},${points[0].y}`;
  if (points.length === 1) return result;
  const slopes = points.slice(1).map((p2, i2) => (p2.y - points[i2].y) / (p2.x - points[i2].x));
  const m2 = points.map((p2, i2) => i2 === 0 ? slopes[0] : i2 === points.length - 1 ? slopes.at(-1) : slopes[i2 - 1] * slopes[i2] <= 0 ? 0 : 2 / (1 / slopes[i2 - 1] + 1 / slopes[i2]));
  for (let i2 = 0; i2 < slopes.length; i2++) {
    if (slopes[i2] === 0) {
      m2[i2] = m2[i2 + 1] = 0;
      continue;
    }
    const a2 = m2[i2] / slopes[i2], b2 = m2[i2 + 1] / slopes[i2], magnitude = Math.hypot(a2, b2);
    if (magnitude > 3) {
      m2[i2] = 3 * a2 / magnitude * slopes[i2];
      m2[i2 + 1] = 3 * b2 / magnitude * slopes[i2];
    }
  }
  for (let i2 = 0; i2 < points.length - 1; i2++) {
    const a2 = points[i2], b2 = points[i2 + 1], dx = (b2.x - a2.x) / 3;
    result += `C${a2.x + dx},${a2.y + m2[i2] * dx} ${b2.x - dx},${b2.y - m2[i2 + 1] * dx} ${b2.x},${b2.y}`;
  }
  return result;
}
function _dashPlotRuns(rows, series, x2, y2, options) {
  const data = options?.connect ? rows.filter((row) => typeof row[series.key] === "number" && Number.isFinite(row[series.key])) : rows;
  return _dashRuns(data, series, x2, y2);
}
function _dashPath(points, options) {
  return options?.smooth ? _dashSpline(points) : points.map((point, index) => `${index ? "L" : "M"}${point.x},${point.y}`).join("");
}
function _dashLine(rows, series, x2, y2, options) {
  return _dashPlotRuns(rows, series, x2, y2, options).map((points) => _dashPath(points, options)).join("");
}
function _dashAreas(rows, series, x2, y2, bottom, options) {
  return _dashPlotRuns(rows, series, x2, y2, options).filter((points) => points.length > 1).map((points) => `${_dashPath(points, options)}L${points.at(-1).x},${bottom}L${points[0].x},${bottom}Z`);
}
function _dashGradientId(id, key) {
  return `${id}-area-${String(key).replace(/[^a-zA-Z0-9_-]/g, "")}`;
}
function _DashGradients({ id, series }) {
  return w.jsx(w.Fragment, { children: series.filter((item) => !item.band).map((item) => w.jsxs("linearGradient", { id: _dashGradientId(id, item.key), x1: "0", y1: "0", x2: "0", y2: "1", children: [
    w.jsx("stop", { offset: "0%", stopColor: item.color, stopOpacity: 0.24 }),
    w.jsx("stop", { offset: "100%", stopColor: item.color, stopOpacity: 0.012 })
  ] }, item.key)) });
}
function _DashPeak({ rows, series, x: x2, y: y2 }) {
  const cpu = series.find((item) => item.key === "cpu");
  if (!cpu) return null;
  const valid = rows.filter((row) => typeof row.cpu === "number" && Number.isFinite(row.cpu));
  if (!valid.length) return null;
  const peak = valid.reduce((a2, b2) => a2.cpu >= b2.cpu ? a2 : b2);
  return w.jsxs("g", { "data-dashboard-peak": "", children: [
    w.jsx("circle", { cx: x2(peak.ts), cy: y2(peak.cpu), r: 6, fill: cpu.color, fillOpacity: 0.12 }),
    w.jsxs("circle", { cx: x2(peak.ts), cy: y2(peak.cpu), r: 3, fill: cpu.color, stroke: "var(--card)", strokeWidth: 1.5, children: [w.jsx("title", { children: `CPU \u5CF0\u503C ${peak.cpu.toFixed(1)}%` })] })
  ] });
}
function _DashGauge({ label, value, foot, percent, tone }) {
  const available = typeof percent === "number" && Number.isFinite(percent);
  return w.jsxs("section", { className: `dash-stat dash-${tone}`, children: [
    w.jsx("h3", { children: label }),
    w.jsx("div", { className: "dash-stat-value", children: value }),
    available && w.jsx("div", { className: "dash-stat-track", role: "meter", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.min(100, Math.max(0, percent)), children: w.jsx("span", { style: { width: `${Math.min(100, Math.max(0, percent))}%` } }) }),
    w.jsx("div", { className: "dash-stat-foot", children: foot })
  ] });
}
function _dashPercentageText(value) {
  return value === null ? "\u2014" : `${value.toFixed(1)}%`;
}
function _detailFlow(tx, rx, rate = false) {
  const format = rate ? _rate : _bytes;
  return `\u2191 ${format(tx)} \xB7 \u2193 ${format(rx)}`;
}
function _detailPair(used, total) {
  return _dataNumber(used) === null || _dataNumber(total) === null ? "\u2014" : `${_bytes(used)} / ${_bytes(total)}`;
}
function _detailLine(label, value) {
  return w.jsxs("div", { className: "detail-fact", children: [w.jsx("dt", { children: label }), w.jsx("dd", { children: value ?? "\u2014" })] }, label);
}
function _detailPanel(title, rows, extra) {
  return w.jsxs("section", { className: "detail-info-panel", children: [w.jsx("h3", { children: title }), w.jsx("dl", { children: rows }), extra] }, title);
}
function _detailRows(data) {
  const map = /* @__PURE__ */ new Map();
  for (const row of data?.metrics || []) {
    const ts = _stamp(row.ts);
    if (ts) map.set(ts, { ...row, ts });
  }
  return [...map.values()].sort((a2, b2) => a2.ts - b2.ts);
}
function _detailPing(data) {
  const probes = [...new Set((data?.ping || []).map((row) => row.task_id))].map((id) => ({ id, name: data?.probes?.[id] || `\u63A2\u6D4B ${id}`, loss: _dataNumber(data?.loss?.[id]) }));
  const map = /* @__PURE__ */ new Map();
  for (const sample of data?.ping || []) {
    const ts = _stamp(sample.ts);
    if (!ts) continue;
    const row = map.get(ts) || { ts };
    row[`t${sample.task_id}`] = _dataNumber(sample.latency);
    row[`l${sample.task_id}`] = _dataNumber(sample.loss);
    map.set(ts, row);
  }
  return { probes, rows: [...map.values()].sort((a2, b2) => a2.ts - b2.ts) };
}
function _DetailSwitch({ checked, onChange, label }) {
  return w.jsxs("label", { className: "detail-switch", children: [w.jsx("input", { type: "checkbox", checked, onChange: (event) => onChange(event.target.checked) }), label] });
}
function _detailToggle(items, value, onChange, label) {
  return w.jsx("div", { className: "detail-segmented", role: "group", "aria-label": label, children: items.map(([key, text]) => w.jsx("button", { type: "button", "aria-pressed": value === key, onClick: () => onChange(key), children: text }, key)) });
}
function _DetailChart({ title, readout, sub, rows, series, hours, unit = "", format, domain = "zero", top, tone }) {
  const values = rows.flatMap((row) => series.map((item) => row[item.key])).filter((value) => typeof value === "number" && Number.isFinite(value));
  const ceiling = top || Math.max(1, ...values) * 1.15;
  return w.jsxs("section", { className: `detail-chart-card detail-tone-${tone || "blue"}`, children: [
    w.jsxs("header", { children: [w.jsx("h3", { children: title }), w.jsxs("div", { children: [w.jsx("strong", { children: readout }), w.jsx("small", { children: sub })] })] }),
    w.jsx("div", { className: "detail-chart-canvas", children: rows.length ? w.jsx(z, { rows, series, hours, unit, format, yFormat: format, top: ceiling, domain, label: `${title}\u5386\u53F2\u56FE\u8868` }) : w.jsx("p", { className: "detail-empty", children: "\u8FD9\u6BB5\u65F6\u95F4\u6682\u65E0\u5386\u53F2\u6570\u636E" }) })
  ] });
}
function _DetailHistory({ node, historyDays, initialView = "resources", onData }) {
  const [view, setView] = C.useState(initialView);
  const [range, setRange] = C.useState(initialView === "latency" ? Math.min(24, typeof historyDays === "number" && historyDays > 0 ? historyDays * 24 : 24) : 1);
  const [mode, setMode] = C.useState("latency");
  const [smooth, setSmooth] = C.useState(false), [connect, setConnect] = C.useState(false);
  const [hidden, setHidden] = C.useState([]), [revision, setRevision] = C.useState(0);
  const [state, setState] = C.useState({ data: null, error: "", loading: true });
  const hours = range || 1;
  const limit = typeof historyDays === "number" && historyDays > 0 ? historyDays * 24 : 24;
  const ranges = C.useRef({ resources: 1, latency: Math.min(24, limit) });
  C.useEffect(() => {
    let active = true, pending = false;
    const controller = new AbortController();
    const load = () => {
      if (pending) return;
      pending = true;
      setState((old) => ({ ...old, loading: true }));
      i(`/nodes/${encodeURIComponent(node.id)}/metrics?hours=${hours}&points=${range === 0 ? 64 : 288}&series=${view === "latency" ? "ping" : "metrics"}`, { signal: controller.signal }).then((data) => {
        if (active) {
          setState({ data, error: "", loading: false });
          onData?.(data);
        }
      }).catch((error) => {
        if (active && error.name !== "AbortError") setState((old) => ({ ...old, error: error.message || "\u7F51\u7EDC\u9519\u8BEF", loading: false }));
      }).finally(() => {
        pending = false;
      });
    };
    setState({ data: null, error: "", loading: true });
    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [node.id, view, range, revision]);
  const setTab = (next) => {
    ranges.current[view] = range;
    setView(next);
    setRange(ranges.current[next]);
    setHidden([]);
    if (!node.embedded) {
      const url = new URL(location.href);
      next === "latency" ? url.searchParams.set("tab", "latency") : url.searchParams.delete("tab");
      history.replaceState({}, "", url);
    }
  };
  const rows = C.useMemo(() => _detailRows(state.data), [state.data]);
  const ping = C.useMemo(() => _detailPing(state.data), [state.data]);
  const m2 = node.online ? node.metrics : null;
  const colors = ["#ec4899", "#14b8a6", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444"];
  const visible = ping.probes.filter((probe) => !hidden.includes(probe.id));
  const processed = C.useMemo(() => {
    if (!smooth || mode !== "latency") return ping.rows;
    return ping.rows.map((row, index) => {
      const result = { ...row };
      for (const probe of ping.probes) {
        const key = `t${probe.id}`;
        if (_dataNumber(row[key]) === null) continue;
        const neighbours = ping.rows.slice(Math.max(0, index - 1), index + 2).map((item) => item[key]).filter((value) => _dataNumber(value) !== null);
        result[key] = neighbours.reduce((a2, b2) => a2 + b2, 0) / neighbours.length;
      }
      return result;
    });
  }, [ping, smooth, mode]);
  const latest = rows.at(-1);
  const coverage = rows.length ? `${_clock(rows[0].ts, true)} \u2014 ${_clock(latest.ts, true)}` : ping.rows.length ? `${_clock(ping.rows[0].ts, true)} \u2014 ${_clock(ping.rows.at(-1).ts, true)}` : "\u6682\u65E0\u91C7\u6837";
  const percentage = (used, total) => _dataNumber(used) !== null && _dataNumber(total) > 0 ? used / total * 100 : null;
  const resourceRows = rows.map((row) => ({ ...row, mem_percent: percentage(row.mem_used, row.mem_total ?? node.mem_total), swap_percent: percentage(row.swap_used, row.swap_total), disk_percent: percentage(row.disk_used, row.disk_total ?? node.disk_total) }));
  const pc = (value) => `${Math.round(value * 10) / 10}%`;
  const count = (value) => String(Math.round(value * 10) / 10);
  const rates = (value) => _rate(value);
  return w.jsxs("div", { className: "detail-history-v2", children: [
    w.jsxs("nav", { className: "detail-history-nav", children: [
      _detailToggle([["resources", "\u8D1F\u8F7D"], ["latency", "Ping"]], view, setTab, "\u56FE\u8868\u7C7B\u578B"),
      _detailToggle([[1, "1 小时"], [6, "6 小时"], [24, "1 天"], [168, "7 天"]].filter(([key]) => key <= limit), range, setRange, "历史范围")

    ] }),
    w.jsxs("section", { className: "detail-history-panel", children: [
      w.jsxs("header", { className: "detail-history-header", children: [
        w.jsx("h2", { children: view === "latency" ? "Ping \u56FE\u8868" : "\u8D1F\u8F7D\u56FE\u8868" }),
        w.jsxs("div", { className: "detail-chart-tools", children: [
          w.jsx("span", { className: "detail-coverage", children: `\u8986\u76D6 ${coverage}` }),
          w.jsx("span", { children: `\u91C7\u6837 ${view === "latency" ? ping.rows.length : rows.length} \u4E2A\u70B9` }),
          view === "latency" && w.jsx(_DetailSwitch, { checked: smooth, onChange: setSmooth, label: "\u524A\u5CF0\u5E73\u6ED1" }),
          w.jsx(_DetailSwitch, { checked: connect, onChange: setConnect, label: "\u65AD\u70B9\u8FDE\u7EBF" }),
          view === "latency" && w.jsx("button", { type: "button", onClick: () => setHidden(hidden.length === ping.probes.length ? [] : ping.probes.map((probe) => probe.id)), children: hidden.length === ping.probes.length ? "\u663E\u793A\u5168\u90E8" : "\u9690\u85CF\u5168\u90E8" }),
          w.jsx("button", { type: "button", disabled: state.loading, onClick: () => setRevision((value) => value + 1), children: state.loading ? "\u66F4\u65B0\u4E2D\u2026" : "\u21BB \u5237\u65B0" }),
          range === 0 && w.jsx("span", { className: "detail-live-badge", children: "\u5B9E\u65F6" })
        ] })
      ] }),
      state.error && w.jsxs("p", { className: "detail-error", role: "alert", children: [`\u8BFB\u53D6\u5386\u53F2\u6570\u636E\u5931\u8D25\uFF1A${state.error}`, w.jsx("button", { type: "button", onClick: () => setRevision((value) => value + 1), children: "\u91CD\u8BD5" })] }),
      w.jsx(_DashboardContext.Provider, { value: { connect, smooth: false }, children: view === "latency" ? w.jsxs(w.Fragment, { children: [
        _detailToggle([["latency", "\u5EF6\u8FDF"], ["loss", "\u4E22\u5305\u7387"]], mode, setMode, "Ping \u6307\u6807"),
        w.jsx("div", { className: "detail-probe-legend", children: ping.probes.map((probe, index) => {
          const last = [...ping.rows].reverse().find((row) => _dataNumber(row[`t${probe.id}`]) !== null);
          const loss = probe.loss;
          return w.jsxs("button", { type: "button", "aria-pressed": !hidden.includes(probe.id), style: { "--probe-color": colors[index % colors.length] }, onClick: () => setHidden((old) => old.includes(probe.id) ? old.filter((id) => id !== probe.id) : [...old, probe.id]), children: [w.jsx("i", {}), probe.name, w.jsx("strong", { children: last ? `${last[`t${probe.id}`].toFixed(1)} ms` : "\u2014" }), w.jsx("span", { children: loss === null ? "\u2014" : `${loss.toFixed(1)}%` })] }, probe.id);
        }) }),
        w.jsx("div", { className: "detail-ping-canvas", children: !visible.length ? w.jsx("p", { className: "detail-empty", children: ping.probes.length ? "\u6CA1\u6709\u9009\u4E2D\u4EFB\u4F55\u63A2\u6D4B" : "\u8FD9\u6BB5\u65F6\u95F4\u6682\u65E0 Ping \u6570\u636E" }) : w.jsx(z, { rows: processed, series: visible.map((probe) => ({ key: `${mode === "loss" ? "l" : "t"}${probe.id}`, name: probe.name, area: false, color: colors[ping.probes.indexOf(probe) % colors.length] })), hours, domain: mode === "latency" ? "auto" : "zero", top: 100, unit: mode === "latency" ? " ms" : "%", left: 52, wheelZoom: true, label: mode === "latency" ? "Ping \u5EF6\u8FDF\u8D70\u52BF" : "Ping \u4E22\u5305\u7387\u8D70\u52BF", format: (value) => mode === "latency" ? `${value.toFixed(1)} ms` : `${value.toFixed(1)}%` }) })
      ] }) : w.jsx("div", { className: "detail-resource-grid", children: [
        w.jsx(_DetailChart, { title: "CPU", readout: m2 ? pc(m2.cpu) : "\u2014", sub: "\u4F7F\u7528\u7387", rows, series: [{ key: "cpu", name: "CPU", color: "#6385ef" }], hours, unit: "", format: pc, top: 100, tone: "blue" }),
        w.jsx(_DetailChart, { title: "\u5185\u5B58", readout: m2 ? _detailPair(m2.mem_used, m2.mem_total) : "\u2014", sub: m2 ? `Swap ${_detailPair(m2.swap_used, m2.swap_total)}` : "Swap \u2014", rows: resourceRows, series: [{ key: "mem_percent", name: "\u5185\u5B58", color: "#a162e8" }, { key: "swap_percent", name: "Swap", color: "#c8a348" }], hours, format: pc, top: 100, tone: "purple" }),
        w.jsx(_DetailChart, { title: "\u78C1\u76D8", readout: m2 ? _detailPair(m2.disk_used, m2.disk_total) : _bytes(node.disk_total), sub: "\u5DF2\u7528\u7A7A\u95F4", rows: resourceRows, series: [{ key: "disk_percent", name: "\u78C1\u76D8", color: "#ed985a" }], hours, format: pc, domain: "auto", tone: "orange" }),
        w.jsx(_DetailChart, { title: "\u7F51\u7EDC", readout: m2 ? _detailFlow(m2.net_tx, m2.net_rx, true) : "\u2014", sub: _detailFlow(node.total_tx, node.total_rx), rows, series: [{ key: "net_tx", name: "\u4E0A\u884C", color: "#ef4444" }, { key: "net_rx", name: "\u4E0B\u884C", color: "#8b5cf6" }], hours, format: rates, tone: "green" }),
        w.jsx(_DetailChart, { title: "\u8FDE\u63A5\u6570", readout: m2 ? `TCP ${m2.tcp} / UDP ${m2.udp}` : "\u2014", sub: "\u8FDE\u63A5", rows, series: [{ key: "tcp", name: "TCP", color: "#a162e8" }, { key: "udp", name: "UDP", color: "#6385ef" }], hours, format: count, tone: "purple" }),
        w.jsx(_DetailChart, { title: "\u8FDB\u7A0B", readout: m2 ? String(m2.procs) : "\u2014", sub: m2?.load ? `\u8D1F\u8F7D ${m2.load.map((value) => value.toFixed(2)).join(" | ")}` : "\u8D1F\u8F7D \u2014", rows, series: [{ key: "procs", name: "\u8FDB\u7A0B", color: "#cca452" }], hours, format: count, tone: "gold" })
      ] }) })
    ] })
  ] });
}
function _StandaloneDashboard(props) {
  const node = props.node, m2 = node.online ? node.metrics : null;
  const [expanded, setExpanded] = C.useState(true);
  const back = backToOverview;
  const [historyData, setHistoryData] = C.useState(null);
  const chips = te(node, props.remarkPlacement ?? "both") ? ne(node) : [];
  const used = _quotaUsed(node), limit = _dataNumber(node.traffic_limit) || 0;
  const latest = _lastSeen(node);
  const peak = _trafficSummary(historyData);
  const peakText = (sample, key) => sample ? `${_rate(sample[key])} (${_clock(sample.ts)})` : "\u2014";
  return w.jsxs("div", { className: "detail-page-v2", "data-detail-dashboard": node.id, children: [
    w.jsx("button", { type: "button", className: "detail-back", onClick: back, children: "\u2039 \u8FD4\u56DE" }),
    w.jsxs("section", { className: "detail-info-section", children: [
      w.jsxs("header", { className: "detail-info-heading", children: [w.jsx(ee, { node }), w.jsx("h1", { children: `${node.name} \u4FE1\u606F` }), w.jsx("button", { type: "button", "aria-label": expanded ? "\u6536\u8D77\u8282\u70B9\u4FE1\u606F" : "\u5C55\u5F00\u8282\u70B9\u4FE1\u606F", "aria-expanded": expanded, onClick: () => setExpanded((value) => !value), children: expanded ? "\u2304" : "\u203A" }), w.jsx("span", { className: `detail-node-state ${node.online ? "is-online" : ""}`, children: node.online ? "\u5728\u7EBF" : "\u79BB\u7EBF" })] }),
      w.jsx(_OfflineLabel, { node }),
      chips.length > 0 && w.jsx("div", { className: "detail-remark-chips", children: w.jsx(v, { chips }) }),
      expanded && w.jsxs("div", { className: "detail-info-grid", children: [
        _detailPanel("\u7CFB\u7EDF", [
          _detailLine("\u72B6\u6001", node.online ? "\u5728\u7EBF" : w.jsx(_OfflineLabel, { node })),
          _detailLine("CPU", node.cpu_name ? `${node.cpu_name.split("@")[0].trim()}${node.cpu_cores ? ` (${node.cpu_cores} \u903B\u8F91\u6838)` : ""}` : "\u2014"),
          _detailLine("\u67B6\u6784", node.arch || "\u2014"),
          _detailLine("\u865A\u62DF\u5316", _virtualizationInfo(node)?.detail || node.virt || "\u2014"),
          _detailLine("\u6838\u663E", w.jsxs("span", { className: "detail-igpu", title: _integratedGpuInfo(node).inferred ? "\u4F9D\u636E CPU \u5B98\u65B9\u89C4\u683C\u5339\u914D\uFF0C\u4E0D\u8868\u793A\u5DF2\u68C0\u6D4B\u5230\u8BBE\u5907\u6216\u9A71\u52A8\u72B6\u6001" : _integratedGpuInfo(node).source, children: [w.jsx("span", { children: _integratedGpuInfo(node).name }), _integratedGpuInfo(node).source !== "\u63A2\u9488\u4E0A\u62A5" && _integratedGpuInfo(node).name !== "\u672A\u4E0A\u62A5" && w.jsx("small", { children: _integratedGpuInfo(node).source })] })),
          _detailLine("\u64CD\u4F5C\u7CFB\u7EDF", node.os || "\u2014")
        ]),
        _detailPanel("\u8D44\u6E90", [
          _detailLine("\u5185\u5B58", m2 ? _detailPair(m2.mem_used, m2.mem_total) : _bytes(node.mem_total)),
          _detailLine("Swap", m2 ? _detailPair(m2.swap_used, m2.swap_total) : _bytes(node.swap_total)),
          _detailLine("\u78C1\u76D8", m2 ? _detailPair(m2.disk_used, m2.disk_total) : _bytes(node.disk_total)),
          _detailLine("\u8D1F\u8F7D", m2?.load ? m2.load.map((value) => value.toFixed(2)).join(" | ") : "\u2014"),
          _detailLine("\u8FD0\u884C\u65F6\u957F", m2 ? c(m2.uptime) : "\u2014"),
          _detailLine("\u7EED\u8D39", _detailRenewal(node)),
          _detailLine("\u5230\u671F", node.expires_at || "\u957F\u671F\u6709\u6548")
        ]),
        _detailPanel("\u7F51\u7EDC", [
          _detailLine("\u5B9E\u65F6\u7F51\u7EDC", m2 ? _detailFlow(m2.net_tx, m2.net_rx, true) : "\u2014"),
          _detailLine("\u6700\u8FD1\u66F4\u65B0", latest ? _clock(latest, true) : "\u2014"),
          _detailLine("本期流量", _detailFlow(node.day_tx, node.day_rx)),
          _detailLine("\u5CF0\u503C\u901F\u5EA6", `\u2191 ${peakText(peak.tx, "net_tx")} \xB7 \u2193 ${peakText(peak.rx, "net_rx")}`)
        ], w.jsxs("div", { className: "detail-quota", children: [
          w.jsx("span", { children: "\u603B\u6D41\u91CF" }),
          w.jsx("strong", { children: _detailFlow(node.total_tx, node.total_rx) }),
          w.jsx("div", { className: `detail-quota-track ${limit ? "" : "is-unlimited"}`, role: limit ? "meter" : void 0, "aria-label": limit ? "\u672C\u671F\u6D41\u91CF\u4F7F\u7528\u7387" : "\u6D41\u91CF\u4E0D\u9650\u91CF", "aria-valuemin": limit ? 0 : void 0, "aria-valuemax": limit ? 100 : void 0, "aria-valuenow": limit ? Math.min(100, (used || 0) / limit * 100) : void 0, children: limit > 0 ? w.jsx("span", { style: { width: `${Math.min(100, (used || 0) / limit * 100)}%` } }) : null }),
          w.jsx("small", { children: `\u672C\u671F ${_bytes(used)} / ${limit ? _bytes(limit) : "\u221E"}` })
        ] }))
      ] })
    ] }),
    w.jsx(_DetailHistory, { key: node.id, node, onData: setHistoryData, historyDays: props.historyDays, initialView: new URLSearchParams(location.search).get("tab") === "latency" ? "latency" : "resources" })
  ] });
}
function _detailRenewal(node) {
  if (!(node.price > 0)) return "\u2014";
  const symbol = { CNY: "\xA5", USD: "$", EUR: "\u20AC", GBP: "\xA3", JPY: "\xA5" }[node.currency] || node.currency || "";
  const period = { monthly: "\u6708", quarterly: "\u5B63", semiannual: "\u534A\u5E74", yearly: "\u5E74", biennial: "\u4E24\u5E74", triennial: "\u4E09\u5E74" }[node.billing_cycle];
  const suffix = period ? ` /${period}` : node.billing_cycle === "once" ? "\uFF08\u4E00\u6B21\u6027\uFF09" : "";
  return `${symbol} ${Number(node.price).toFixed(2)}${suffix}`;
}
