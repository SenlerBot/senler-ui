import * as e from "react";
import { cva as t } from "class-variance-authority";
import { literalKeys as n } from "../lib/literal-keys.js";
import { AI_KIND as r, getAiLabelFallback as i } from "../lib/ai-auto-attributes.js";
import { cn as a } from "../lib/utils/cn.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/atoms/switch.tsx
var l = {
	xs: "h-3.5 w-5.5 p-0.5",
	tiny: "h-4 w-[26px] p-0.5",
	small: "h-5 w-7.5 p-0.75"
}, u = n(l), d = {
	size: "small",
	value: "on"
}, f = {
	xs: "size-2.5 data-[state=checked]:translate-x-2",
	tiny: "size-3 data-[state=checked]:translate-x-2.5",
	small: "size-4 data-[state=checked]:translate-x-2"
}, p = t("peer inline-flex cursor-pointer shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", {
	variants: { size: l },
	defaultVariants: { size: d.size }
}), m = t("pointer-events-none block rounded-full ring-0 transition-transform", {
	variants: { size: f },
	defaultVariants: { size: d.size }
}), h = {
	position: "absolute",
	width: "1px",
	height: "1px",
	margin: "0",
	padding: "0",
	opacity: "0",
	pointerEvents: "none"
};
function g(e) {
	return e ? "checked" : "unchecked";
}
var _ = e.forwardRef(({ checked: t, defaultChecked: n = !1, onCheckedChange: l, disabled: u = !1, required: f = !1, name: _, value: v = d.value, form: y, className: b, size: x, onClick: S, "aria-label": C, title: w, "data-ai-kind": T, "data-ai-label": E, ...D }, O) => {
	let k = t !== void 0, [A, j] = e.useState(n), M = t ?? A, N = g(M), P = !!_ || f || !!y, F = i(E, typeof C == "string" ? C : void 0, typeof w == "string" ? w : void 0, void 0, _), I = e.useCallback((e) => {
		if (S?.(e), e.defaultPrevented || u) return;
		let t = !M;
		k || j(t), l?.(t);
	}, [
		M,
		u,
		k,
		l,
		S
	]);
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("button", {
		...D,
		ref: O,
		type: "button",
		role: "switch",
		"aria-checked": M,
		"aria-required": f,
		disabled: u,
		"data-slot": "switch",
		"data-ai-kind": T ?? r.field,
		"data-ai-label": F,
		"data-state": N,
		"data-disabled": u ? "" : void 0,
		"aria-label": C,
		title: w,
		className: a(p({
			size: x,
			className: b
		}), "bg-input", "focus-visible:border-ring focus-visible:ring-ring/50", "hover:bg-muted", "focus:bg-muted", "data-[state=checked]:bg-primary", "data-[state=checked]:hover:bg-primary/90", "data-[state=checked]:focus:bg-primary/90"),
		onClick: I,
		children: /* @__PURE__ */ s("span", {
			"data-slot": "switch-thumb",
			"data-state": N,
			"data-disabled": u ? "" : void 0,
			className: a(m({ size: x }), "bg-background shadow-md", "data-[state=unchecked]:translate-x-0")
		})
	}), P ? /* @__PURE__ */ s("input", {
		"aria-hidden": "true",
		type: "checkbox",
		tabIndex: -1,
		name: _,
		form: y,
		value: v,
		checked: M,
		required: f,
		disabled: u,
		readOnly: !0,
		style: h
	}) : null] });
});
_.displayName = "Switch";
export { _ as Switch, d as switchDefaults, l as switchSizeClasses, u as switchSizeOptions, f as switchThumbSizeClasses };
