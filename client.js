window.__ModuleLoader__.load({
	id: "dsh-pc-almanac",
	factory: (require) => {
		const module = { exports: {} };
		const exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// client-src.jsx
var client_src_exports = {};
__export(client_src_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_src_exports);
var import_react = require("react");
var import_react_dom = require("react-dom");
var import_jsx_runtime = require("react/jsx-runtime");
var PANEL_WIDTH = "min(404px, calc(100vw - 24px))";
var PANEL_GAP = 8;
var PANEL_MARGIN = 12;
var css = `
.dsh-pca-root {
	position: relative;
	display: flex;
	-webkit-app-region: no-drag;
}
/* \u4E0E\u6807\u9898\u680F\u5176\u4ED6\u56FE\u6807\u6309\u94AE\u540C\u5C3A\u5BF8\uFF0828\xD728 \u5706\u5F62\u3001\u65E0\u8FB9\u6846\uFF09\uFF0C\u53EA\u9760\u56FE\u6807\u8868\u8FBE\u3002 */
.dsh-pca-trigger {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 28px;
	height: 28px;
	padding: 0;
	border: none;
	border-radius: 50%;
	background: 0 0;
	color: var(--dsw-alias-label-secondary);
	line-height: 1;
	cursor: pointer;
	transition: background var(--ds-transition-duration-slow) var(--ds-ease-in-out),
		color var(--ds-transition-duration-slow) var(--ds-ease-in-out);
}
.dsh-pca-trigger:hover {
	background: var(--dsw-alias-interactive-bg-hover);
	color: var(--dsw-alias-label-primary);
}
.dsh-pca-trigger[aria-expanded="true"] {
	background: var(--dsw-alias-interactive-bg-hover);
	color: var(--dsw-alias-label-primary);
}
.dsh-pca-trigger:focus-visible {
	outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-border-selected));
	outline-offset: -1px;
}
.dsh-pca-trigger-glyph { display: inline-flex; }

.dsh-pca-panel {
	position: fixed;
	z-index: 2147483000;
	box-sizing: border-box;
	width: ${PANEL_WIDTH};
	overflow: auto;
	overscroll-behavior: contain;
	padding: 12px;
	border: 1px solid var(--dsw-alias-border-l2);
	border-radius: var(--dsw-radius-panel, 16px);
	background: var(--dsw-alias-bg-layer-1);
	box-shadow: var(--dsw-shadow-lv3, var(--dsw-shadow-lv2));
	color: var(--dsw-alias-label-primary);
	font-family: var(--dsw-font-family);
	font-size: var(--dsw-font-xs-13);
	line-height: 1.55;
	animation: dsh-pca-in var(--ds-transition-duration-slow) var(--ds-ease-in-out);
}
.dsh-pca-panel::-webkit-scrollbar { width: 8px; }
.dsh-pca-panel::-webkit-scrollbar-thumb {
	background: var(--dsw-alias-scrollbar-bg-l2, var(--dsw-alias-border-l2));
	border-radius: 8px;
}
@keyframes dsh-pca-in {
	from { opacity: 0; transform: translateY(-6px) scale(0.985); }
	to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
	.dsh-pca-panel { animation: none; }
}

.dsh-pca-bar {
	display: flex;
	align-items: center;
	gap: 4px;
	padding: 3px;
	border: 1px solid var(--dsw-alias-border-l1);
	border-radius: 10px;
	background: var(--dsw-alias-bg-base);
}
.dsh-pca-date {
	flex: 1;
	min-width: 0;
	height: 24px;
	padding: 0 4px;
	border: none;
	border-radius: 6px;
	background: 0 0;
	color: var(--dsw-alias-label-primary);
	font-family: inherit;
	font-size: var(--dsw-font-xxs-12);
	font-variant-numeric: tabular-nums;
	outline: none;
}
.dsh-pca-date::-webkit-calendar-picker-indicator { cursor: pointer; opacity: 0.6; }
.dsh-pca-date::-webkit-calendar-picker-indicator:hover { opacity: 1; }
.dsh-pca-date:focus-visible { box-shadow: inset 0 0 0 1px var(--dsw-alias-border-selected); }
.dsh-pca-chip {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	height: 24px;
	padding: 0 8px;
	border: none;
	border-radius: 6px;
	background: 0 0;
	color: var(--dsw-alias-label-secondary);
	font-family: inherit;
	font-size: var(--dsw-font-xxs-12);
	font-weight: 600;
	cursor: pointer;
	white-space: nowrap;
	transition: background var(--ds-transition-duration-fast) var(--ds-ease-in-out),
		color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}
.dsh-pca-chip:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-pca-chip:focus-visible {
	outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-border-selected));
	outline-offset: -1px;
}
.dsh-pca-chip[aria-pressed="true"] { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-pca-chip[disabled] { opacity: 0.45; cursor: default; background: 0 0; }

.dsh-pca-body {
	transition: opacity var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}
.dsh-pca-body[data-pending="true"] { opacity: 0.6; }

.dsh-pca-hero {
	display: flex;
	gap: 12px;
	align-items: flex-start;
	margin-top: 10px;
	padding: 13px 14px;
	border: 1px solid var(--dsw-alias-border-l1);
	border-radius: var(--dsw-radius-lg, 12px);
	background: var(--dsw-alias-bg-layer-2);
}
.dsh-pca-hero-main { flex: 1; min-width: 0; }
.dsh-pca-entry {
	display: block;
	font-family: var(--dsw-font-family-brand, var(--dsw-font-family));
	font-size: var(--dsw-font-m-18-font-size, 18px);
	font-weight: 700;
	letter-spacing: 0.06em;
	line-height: 1.25;
}
.dsh-pca-hero-sub {
	margin-top: 2px;
	color: var(--dsw-alias-label-tertiary);
	font-size: var(--dsw-font-xxs-12);
	font-variant-numeric: tabular-nums;
}
.dsh-pca-stars {
	display: inline-flex;
	align-items: center;
	margin-top: 9px;
	color: var(--dsw-alias-state-warn-primary);
	font-size: 15px;
	letter-spacing: 3px;
	line-height: 1;
}
.dsh-pca-stars-empty { color: var(--dsw-alias-label-dimmed); }
.dsh-pca-stars-row {
	display: flex;
	align-items: center;
	gap: 7px;
}
.dsh-pca-stars-tail {
	color: var(--dsw-alias-label-tertiary);
	font-size: var(--dsw-font-xxs-12);
	letter-spacing: 0.02em;
}
.dsh-pca-fortune {
	margin-top: 7px;
	font-size: var(--dsw-font-base-16-font-size, 16px);
	font-weight: 600;
	line-height: 1.4;
}
.dsh-pca-seal {
	flex: none;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 34px;
	height: 52px;
	border: 1.5px solid var(--dsw-alias-state-error-primary);
	border-radius: 8px;
	color: var(--dsw-alias-state-error-primary);
	font-family: var(--dsw-font-family-brand, var(--dsw-font-family));
	font-size: 14px;
	font-weight: 700;
	letter-spacing: 0.16em;
	line-height: 1;
	writing-mode: vertical-rl;
	text-orientation: upright;
	user-select: none;
}

.dsh-pca-tiles {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 8px;
	margin-top: 8px;
}
.dsh-pca-tile {
	min-width: 0;
	padding: 9px 11px;
	border: 1px solid var(--dsw-alias-border-l1);
	border-radius: var(--dsw-radius-md, 10px);
	background: var(--dsw-alias-bg-base);
}
.dsh-pca-tile-label {
	display: flex;
	align-items: center;
	gap: 4px;
	color: var(--dsw-alias-label-tertiary);
	font-size: var(--dsw-font-xxs-12);
	letter-spacing: 0.02em;
	line-height: 1.4;
}
.dsh-pca-tile-value {
	margin-top: 3px;
	color: var(--dsw-alias-label-primary);
	font-size: var(--dsw-font-xs-13);
	font-weight: 600;
	line-height: 1.4;
	word-break: break-word;
}

.dsh-pca-cols {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 8px;
	margin-top: 8px;
}
.dsh-pca-col {
	min-width: 0;
	padding: 8px 8px 9px;
	border: 1px solid var(--dsw-alias-border-l1);
	border-radius: var(--dsw-radius-md, 10px);
	background: var(--dsw-alias-bg-base);
}
.dsh-pca-col-head {
	display: flex;
	align-items: center;
	justify-content: center;
	margin: -8px -8px 7px;
	padding: 3px 0;
	border-bottom: 1px solid var(--dsw-alias-border-l1);
	border-radius: 10px 10px 0 0;
	font-family: var(--dsw-font-family-brand, var(--dsw-font-family));
	font-size: var(--dsw-font-xxs-12);
	font-weight: 700;
	letter-spacing: 0.18em;
}
.dsh-pca-col-good .dsh-pca-col-head { color: var(--dsw-alias-state-success-primary); }
.dsh-pca-col-bad .dsh-pca-col-head { color: var(--dsw-alias-state-error-primary); }
.dsh-pca-list {
	margin: 0;
	padding: 0;
	list-style: none;
	display: flex;
	flex-direction: column;
	gap: 7px;
}
.dsh-pca-item-name {
	font-size: var(--dsw-font-xs-13);
	font-weight: 600;
	line-height: 1.4;
	word-break: break-word;
}
.dsh-pca-item-reason {
	margin-top: 1px;
	color: var(--dsw-alias-label-tertiary);
	font-size: var(--dsw-font-xxs-12);
	line-height: 1.4;
	word-break: break-word;
}

.dsh-pca-state {
	padding: 22px 6px;
	color: var(--dsw-alias-label-tertiary);
	text-align: center;
	font-size: var(--dsw-font-xxs-12);
}
.dsh-pca-state[data-error="true"] { color: var(--dsw-alias-state-error-primary); }
.dsh-pca-retry {
	margin-left: 6px;
	border: none;
	background: 0 0;
	color: var(--dsw-alias-link);
	font-family: inherit;
	font-size: inherit;
	cursor: pointer;
	text-decoration: underline;
}
`;
function toKey(date) {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}
function parseKey(key) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : null;
}
function offsetKey(key, days) {
  const date = parseKey(key);
  if (!date) return key;
  date.setDate(date.getDate() + days);
  return toKey(date);
}
async function fetchAlmanac(date) {
  const base = document.baseURI.endsWith("/") ? document.baseURI : `${document.baseURI}/`;
  const url = new URL("dsh-pc-almanac/today", base);
  url.searchParams.set("date", date);
  const response = await fetch(url, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
function Glyph({ name, size = 12 }) {
  const paths = {
    left: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.5 3.5 5 8l4.5 4.5" }),
    right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.5 3.5 11 8l-4.5 4.5" }),
    clock: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8", cy: "8", r: "5.6" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 4.9v3.4l2.2 1.3" })
    ] }),
    compass: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "8", cy: "8", r: "5.6" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m10.3 5.7-1.3 3.3-3.3 1.3 1.3-3.3z" })
    ] }),
    cup: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 3h8l-1 6.3a3.1 3.1 0 0 1-6 0z" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.3 12.7h3.4" })
    ] })
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.3",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      children: paths[name]
    }
  );
}
function AlmanacGlyph({ size = 18 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.5 3.2h11a1.3 1.3 0 0 1 1.3 1.3v15.3a1.3 1.3 0 0 1-1.3 1.3h-11a1.3 1.3 0 0 1-1.3-1.3V4.5a1.3 1.3 0 0 1 1.3-1.3Z" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.2 8.1h13.6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.1 2.2v3.4M14.9 2.2v3.4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 12.3h1.6M13.4 12.3H15M9 16.6h1.6M13.4 16.6H15", strokeWidth: "1.9" })
      ]
    }
  );
}
function Stars({ value }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-pca-stars", role: "img", "aria-label": `${value} / 5`, children: [
    "\u2605".repeat(value),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-pca-stars-empty", children: "\u2605".repeat(5 - value) })
  ] });
}
function Column({ kind, title, items }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `dsh-pca-col dsh-pca-col-${kind}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-col-head", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "dsh-pca-list", children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-item-name", children: item.name }),
      item.reason ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-item-reason", children: item.reason }) : null
    ] }, `${item.name}-${index}`)) })
  ] });
}
function Body({ data }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-hero", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-hero-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-pca-entry", children: data.entry }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-hero-sub", children: [
          data.date,
          data.isWeekend ? ` \xB7 ${data.weekendNote}` : ""
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-stars-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, { value: data.star }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-pca-stars-tail", children: "\u8FD0\u52BF" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-fortune", children: data.fortune })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-seal", "aria-hidden": "true", children: data.labels.seal })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-tiles", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-tile", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-tile-label", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glyph, { name: "compass" }),
          data.labels.direction
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-tile-value", children: data.direction })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-tile", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-tile-label", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glyph, { name: "cup" }),
          data.labels.drink
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-tile-value", children: data.drink })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-cols", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, { kind: "good", title: data.labels.good, items: data.good }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, { kind: "bad", title: data.labels.bad, items: data.bad })
    ] })
  ] });
}
function AlmanacButton({ t }) {
  const [open, setOpen] = (0, import_react.useState)(false);
  const [key, setKey] = (0, import_react.useState)(() => toKey(/* @__PURE__ */ new Date()));
  const [state, setState] = (0, import_react.useState)({ loading: false, error: null, data: null });
  const [anchor, setAnchor] = (0, import_react.useState)({ top: 0, right: 0, maxHeight: 640 });
  const rootRef = (0, import_react.useRef)(null);
  const panelRef = (0, import_react.useRef)(null);
  const triggerRef = (0, import_react.useRef)(null);
  const today = toKey(/* @__PURE__ */ new Date());
  const place = (0, import_react.useCallback)(() => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const top = rect.bottom + PANEL_GAP;
    setAnchor({
      top,
      right: Math.max(PANEL_MARGIN, window.innerWidth - rect.right),
      maxHeight: Math.max(260, window.innerHeight - top - PANEL_MARGIN)
    });
  }, []);
  (0, import_react.useEffect)(() => {
    if (!open) return void 0;
    let alive = true;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    fetchAlmanac(key).then(
      (data2) => {
        if (alive) setState({ loading: false, error: null, data: data2 });
      },
      (cause) => {
        if (!alive) return;
        const message = cause instanceof Error ? cause.message : String(cause);
        setState((prev) => ({ ...prev, loading: false, error: message }));
      }
    );
    return () => {
      alive = false;
    };
  }, [open, key]);
  (0, import_react.useEffect)(() => {
    if (!open) return void 0;
    place();
    const onPointerDown = (event) => {
      if (rootRef.current?.contains(event.target) || panelRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, place]);
  (0, import_react.useEffect)(() => {
    if (open) panelRef.current?.focus();
  }, [open]);
  const shift = (days) => setKey((current) => offsetKey(current, days));
  const data = state.data;
  const pending = state.loading || data !== null && data.date !== key;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-root", ref: rootRef, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        ref: triggerRef,
        className: "dsh-pca-trigger",
        "aria-expanded": open,
        "aria-haspopup": "dialog",
        "aria-label": "\u7A0B\u5E8F\u5458\u8001\u9EC4\u5386",
        title: "\u7A0B\u5E8F\u5458\u8001\u9EC4\u5386",
        onClick: () => {
          if (!open) setKey(toKey(/* @__PURE__ */ new Date()));
          setOpen((value) => !value);
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-pca-trigger-glyph", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlmanacGlyph, {}) })
      }
    ),
    open ? (0, import_react_dom.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          ref: panelRef,
          className: "dsh-pca-panel",
          role: "dialog",
          "aria-label": "\u7A0B\u5E8F\u5458\u8001\u9EC4\u5386",
          tabIndex: -1,
          style: { top: anchor.top, right: anchor.right, maxHeight: anchor.maxHeight },
          onKeyDown: (event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              shift(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              shift(1);
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-bar", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-pca-chip",
                  "aria-label": "\u524D\u4E00\u5929",
                  onClick: () => shift(-1),
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glyph, { name: "left" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  className: "dsh-pca-date",
                  type: "date",
                  value: key,
                  min: "1970-01-01",
                  max: "2099-12-31",
                  "aria-label": "\u9009\u62E9\u65E5\u671F",
                  onChange: (event) => {
                    if (event.target.value) setKey(event.target.value);
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-pca-chip",
                  "aria-pressed": key === today,
                  disabled: key === today,
                  onClick: () => setKey(today),
                  children: "\u4ECA\u5929"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-pca-chip",
                  "aria-label": "\u540E\u4E00\u5929",
                  onClick: () => shift(1),
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glyph, { name: "right" })
                }
              )
            ] }),
            state.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-pca-state", "data-error": "true", children: [
              "\u53D6\u6570\u5931\u8D25\uFF1A",
              state.error,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsh-pca-retry", onClick: () => setKey(String(key)), children: "\u91CD\u8BD5" })
            ] }) : null,
            !data && !state.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-state", children: "\u6B63\u5728\u7FFB\u9EC4\u5386\u2026" }) : null,
            data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-pca-body", "data-pending": pending ? "true" : "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, { data }) }) : null
          ]
        }
      ),
      document.body
    ) : null
  ] });
}
function apply(ctx) {
  ctx.effect(() => {
    const style = document.createElement("style");
    style.dataset.dshPcAlmanac = "";
    style.textContent = css;
    document.head.append(style);
    return () => style.remove();
  });
  ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
    name: "conversation.session.header.utilities",
    id: "dsh-pc-almanac:entry",
    order: 40,
    registrant: "dsh-pc-almanac"
  }, () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlmanacButton, {})));
}
var inject = ["slots", "locale"];

		return module.exports;
	},
});
