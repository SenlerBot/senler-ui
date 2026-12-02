import "react";
import { cva as e } from "class-variance-authority";
import { literalKeys as t } from "../lib/literal-keys.js";
import { cn as n } from "../lib/utils/cn.js";
import { jsx as r } from "react/jsx-runtime";
// src/atoms/alert.tsx
var i = {
	default: "bg-card text-card-foreground",
	destructive: "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90"
}, a = t(i), o = { variant: "default" }, s = e("relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current", {
	variants: { variant: i },
	defaultVariants: { variant: o.variant }
});
function c({ className: e, variant: t, ...i }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "alert",
		role: "alert",
		className: n(s({ variant: t }), e),
		...i
	});
}
function l({ className: e, ...t }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "alert-title",
		className: n("col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight", e),
		...t
	});
}
function u({ className: e, ...t }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "alert-description",
		className: n("text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed", e),
		...t
	});
}
export { c as Alert, u as AlertDescription, l as AlertTitle, o as alertDefaults, i as alertVariantClasses, a as alertVariantOptions };
