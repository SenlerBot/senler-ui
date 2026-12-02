import * as e from "react";
import * as t from "@radix-ui/react-tabs";
import { cn as n } from "../lib/utils/cn.js";
import { cva as r } from "class-variance-authority";
import { literalKeys as i } from "../lib/literal-keys.js";
import { AI_KIND as a, getAiLabelFallback as o } from "../lib/ai-auto-attributes.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/atoms/tabs.tsx
var l = {
	default: "gap-[2px] rounded-full bg-muted px-1 py-1",
	underline: "gap-6 border-b border-border"
}, u = i(l), d = {
	small: "h-7",
	medium: "h-8",
	large: "h-10"
}, f = i(d), p = {
	variant: "default",
	size: "medium"
}, m = { variant: "default" }, h = {
	default: "data-[state=active]:bg-background box-border rounded-full px-[6px] py-1 text-[13px] font-medium leading-4 tracking-[-0.0325px] text-foreground",
	underline: "relative h-full pb-3 pt-0 px-0 text-[15px] font-normal text-muted-foreground data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-[2px] data-[state=active]:after:bg-primary"
}, g = {
	small: "text-xs",
	medium: "text-[13px]",
	large: "text-sm"
}, _ = r("inline-flex items-center", {
	variants: {
		variant: l,
		size: d
	},
	defaultVariants: {
		variant: p.variant,
		size: p.size
	}
}), v = r("inline-flex items-center justify-center gap-1.5 whitespace-nowrap outline-none transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0", {
	variants: {
		variant: h,
		size: g
	},
	compoundVariants: [
		{
			variant: "default",
			size: "small",
			className: "h-5"
		},
		{
			variant: "default",
			size: "medium",
			className: "h-6"
		},
		{
			variant: "default",
			size: "large",
			className: "h-8"
		}
	],
	defaultVariants: {
		variant: m.variant,
		size: p.size
	}
});
function y({ className: e, ...r }) {
	return /* @__PURE__ */ s(t.Root, {
		"data-slot": "tabs",
		className: n("flex flex-col", e),
		...r
	});
}
function b({ variant: r, count: i, className: l, children: u, "data-ai-kind": d, "data-ai-label": f, onPointerDown: h, onKeyDown: g, onBlur: _, ...y }) {
	let [b, S] = e.useState(!1), C = e.useContext(x), w = r || C?.variant || m.variant, T = C?.size || p.size, E = o(f, void 0, void 0, void 0, void 0, u);
	return /* @__PURE__ */ c(t.Trigger, {
		"data-slot": "tabs-trigger",
		"data-ai-kind": d ?? a.tab,
		"data-ai-label": E,
		className: n(v({
			variant: w,
			size: T
		}), !b && "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", l),
		...y,
		onPointerDown: (e) => {
			e.button === 0 && S(!0), h?.(e);
		},
		onKeyDown: (e) => {
			S(!1), g?.(e);
		},
		onBlur: (e) => {
			S(!1), _?.(e);
		},
		children: [u, i !== void 0 && i > 0 && /* @__PURE__ */ s("span", {
			className: "text-muted-foreground font-normal",
			children: i
		})]
	});
}
var x = e.createContext(null), S = e.forwardRef(({ size: e = p.size, variant: r = p.variant, className: i, children: a, ...o }, c) => /* @__PURE__ */ s(x.Provider, {
	value: {
		variant: r,
		size: e
	},
	children: /* @__PURE__ */ s(t.List, {
		ref: c,
		"data-slot": "tabs-list",
		"data-variant": r,
		className: n(_({
			size: e,
			variant: r
		}), "w-fit max-w-full self-start", i),
		...o,
		children: a
	})
}));
S.displayName = "TabsList";
function C({ className: e, ...r }) {
	return /* @__PURE__ */ s(t.Content, {
		"data-slot": "tabs-content",
		className: n("flex-1 outline-none w-full", e),
		...r
	});
}
export { C as TabsContent, S as TabsList, y as TabsRoot, b as TabsTrigger, p as tabsListDefaults, d as tabsListSizeClasses, f as tabsListSizeOptions, l as tabsListVariantClasses, u as tabsListVariantOptions, m as tabsTriggerDefaults, g as tabsTriggerSizeClasses, h as tabsTriggerVariantClasses };
