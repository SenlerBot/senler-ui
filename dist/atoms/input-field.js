import { forwardRef as e, useId as t } from "react";
import { Input as n } from "./input.js";
import { Field as r, FieldDescription as i, FieldError as a, FieldLabel as o } from "./field.js";
import { cn as s } from "../lib/utils/cn.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/atoms/input-field.tsx
function u(e) {
	return e != null && typeof e != "boolean" && e !== "";
}
var d = e(({ id: e, label: d, startAdornment: f, endAdornment: p, error: m, helperText: h, className: g, ..._ }, v) => {
	let y = t(), b = e ?? y, x = h ? `${y}-helper` : void 0, S = [_["aria-describedby"], x].filter(Boolean).join(" "), C = u(f), w = u(p);
	return /* @__PURE__ */ l(r, {
		className: "gap-1",
		children: [
			d && /* @__PURE__ */ c(o, {
				htmlFor: b,
				children: d
			}),
			/* @__PURE__ */ l("div", {
				className: C || w ? "input-field-group" : void 0,
				onClick: (e) => {
					e.target === e.currentTarget && e.currentTarget.querySelector("input")?.focus();
				},
				children: [
					C && /* @__PURE__ */ c("span", {
						className: "pointer-events-none flex min-w-0 items-center ps-3 text-sm text-muted-foreground [overflow-wrap:anywhere]",
						children: f
					}),
					/* @__PURE__ */ c(n, {
						..._,
						id: b,
						ref: v,
						"aria-invalid": m || _["aria-invalid"],
						"aria-describedby": S || void 0,
						className: s(C && "ps-2", w && "pe-2", g)
					}),
					w && /* @__PURE__ */ c("span", {
						className: "pointer-events-none flex min-w-0 items-center pe-3 text-sm text-muted-foreground [overflow-wrap:anywhere]",
						children: p
					})
				]
			}),
			m && h && /* @__PURE__ */ c(a, {
				id: x,
				children: h
			}),
			!m && h && /* @__PURE__ */ c(i, {
				id: x,
				children: h
			})
		]
	});
});
d.displayName = "InputField";
export { d as InputField };
