import { forwardRef as e, useId as t } from "react";
import { Input as n } from "./input.js";
import { Field as r, FieldDescription as i, FieldError as a, FieldLabel as o } from "./field.js";
import { cn as s } from "../lib/utils/cn.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/atoms/input-field.tsx
var u = e(({ label: e, startAdornment: u, endAdornment: d, error: f, helperText: p, ...m }, h) => {
	let g = t();
	return /* @__PURE__ */ l(r, {
		className: "gap-1",
		children: [
			e && /* @__PURE__ */ c(o, {
				htmlFor: g,
				children: e
			}),
			/* @__PURE__ */ l("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ c(n, {
						id: g,
						ref: h,
						...m,
						className: s({
							"ps-9": u,
							"pe-9": d
						}, m.className)
					}),
					u && /* @__PURE__ */ c("span", {
						className: "pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-sm text-muted-foreground peer-disabled:opacity-50",
						children: u
					}),
					d && /* @__PURE__ */ c("span", {
						className: "pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-sm text-muted-foreground peer-disabled:opacity-50",
						children: d
					})
				]
			}),
			f && p && /* @__PURE__ */ c(a, { children: p }),
			!f && p && /* @__PURE__ */ c(i, { children: p })
		]
	});
});
u.displayName = "InputField";
export { u as InputField };
