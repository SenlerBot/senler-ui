import * as e from "react";
import { Input as t } from "./input.js";
import { Label as n } from "./label.js";
import { Textarea as r } from "./textarea.js";
import { cn as i } from "../lib/utils/cn.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/atoms/text-field.tsx
function s(e, t) {
	typeof e == "function" ? e(t) : e && (e.current = t);
}
var c = {
	small: "h-9 text-sm",
	medium: "h-10 text-base"
}, l = e.forwardRef((e, l) => {
	let { label: u, error: d, helperText: f, fullWidth: p, size: m = "medium", startAdornment: h, endAdornment: g, className: _, maxRows: v } = e, y = i(p && "w-full", _), b = i(c[m], d && "border-destructive focus-visible:ring-destructive", h && "pl-10", g && "pr-12"), x = () => {
		if (e.multiline) {
			let { multiline: t, label: n, error: o, helperText: c, fullWidth: u, size: d, startAdornment: f, endAdornment: p, maxRows: m, className: h, rows: g, ..._ } = e;
			return /* @__PURE__ */ a(r, {
				ref: (e) => s(l, e),
				rows: g,
				className: i(b, v && "resize-none overflow-auto"),
				style: v ? { maxHeight: `${v * 1.5}em` } : void 0,
				..._
			});
		}
		let { multiline: n, label: o, error: c, helperText: u, fullWidth: d, size: f, startAdornment: p, endAdornment: m, maxRows: h, className: g, ..._ } = e;
		return /* @__PURE__ */ a(t, {
			ref: (e) => s(l, e),
			className: b,
			..._
		});
	};
	return /* @__PURE__ */ o("div", {
		className: y,
		children: [
			u ? /* @__PURE__ */ a(n, {
				className: i("mb-1.5", d && "text-destructive"),
				children: u
			}) : null,
			h || g ? /* @__PURE__ */ o("div", {
				className: "relative",
				children: [
					x(),
					h ? /* @__PURE__ */ a("div", {
						className: "pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center",
						children: h
					}) : null,
					g ? /* @__PURE__ */ a("div", {
						className: "absolute right-1 top-1/2 flex -translate-y-1/2 items-center",
						children: g
					}) : null
				]
			}) : x(),
			f ? /* @__PURE__ */ a("p", {
				className: i("mt-1.5 text-xs", d ? "text-destructive" : "text-muted-foreground"),
				children: f
			}) : null
		]
	});
});
l.displayName = "TextField";
export { l as TextField };
