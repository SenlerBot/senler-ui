import * as e from "react";
import * as t from "@radix-ui/react-select";
import { Check as n, ChevronDown as r, ChevronUp as i } from "lucide-react";
import { overlayLayerClassName as a, overlayMotionClassName as o, overlaySideAnimationClassName as s, overlaySolidSurfaceClassName as c, overlayStateAnimationClassName as l } from "../lib/overlay-styles.js";
import { AI_KIND as u, getAiLabelFallback as d } from "../lib/ai-auto-attributes.js";
import { cn as f } from "../lib/utils/cn.js";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
// src/atoms/select.tsx
var h = ["popper", "item-aligned"], g = { position: "popper" }, _ = t.Root, v = t.Group, y = t.Value, b = f("flex min-h-8 w-full min-w-0 cursor-pointer items-center justify-between gap-1 rounded-lg border border-input-border bg-background px-2 py-1.5 text-start text-sm outline-none transition-[color,border-color,box-shadow]", "focus-visible:input-focus-ring data-[state=open]:not-aria-invalid:input-focus-ring aria-invalid:input-error-ring disabled:cursor-not-allowed disabled:border-input disabled:opacity-50"), x = e.forwardRef(({ className: e, children: n, "aria-label": i, title: a, "data-ai-kind": o, "data-ai-label": s, ...c }, l) => {
	let h = d(s, typeof i == "string" ? i : void 0, typeof a == "string" ? a : void 0, void 0, void 0, n);
	return /* @__PURE__ */ m(t.Trigger, {
		ref: l,
		"data-slot": "select-trigger",
		className: f(b, "[&>span]:min-w-0 [&>span]:line-clamp-1", e),
		"data-ai-kind": o ?? u.field,
		"data-ai-label": h,
		"aria-label": i,
		title: a,
		...c,
		children: [n, /* @__PURE__ */ p(t.Icon, {
			asChild: !0,
			children: /* @__PURE__ */ p(r, { className: "h-4 w-4 shrink-0 opacity-50" })
		})]
	});
});
x.displayName = t.Trigger.displayName;
var S = e.forwardRef(({ className: e, ...n }, r) => /* @__PURE__ */ p(t.ScrollUpButton, {
	ref: r,
	className: f("flex cursor-pointer items-center justify-center py-1", e),
	...n,
	children: /* @__PURE__ */ p(i, { className: "h-4 w-4" })
}));
S.displayName = t.ScrollUpButton.displayName;
var C = e.forwardRef(({ className: e, ...n }, i) => /* @__PURE__ */ p(t.ScrollDownButton, {
	ref: i,
	className: f("flex cursor-pointer items-center justify-center py-1", e),
	...n,
	children: /* @__PURE__ */ p(r, { className: "h-4 w-4" })
}));
C.displayName = t.ScrollDownButton.displayName;
var w = e.forwardRef(({ className: e, children: n, position: r = g.position, ...i }, u) => /* @__PURE__ */ p(t.Portal, { children: /* @__PURE__ */ m(t.Content, {
	ref: u,
	className: f("relative max-h-96 min-w-[8rem] max-w-[calc(100vw-1.25rem)]", c, a, l, s, o, r === "popper" && "min-w-[min(max(8rem,var(--radix-select-trigger-width)),var(--radix-select-content-available-width))] max-w-[var(--radix-select-content-available-width)] max-h-[min(24rem,var(--radix-select-content-available-height))] data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
	position: r,
	...i,
	children: [
		/* @__PURE__ */ p(S, {}),
		/* @__PURE__ */ p(t.Viewport, {
			className: f("min-w-0 p-1", r === "popper" && "w-full"),
			children: n
		}),
		/* @__PURE__ */ p(C, {})
	]
}) }));
w.displayName = t.Content.displayName;
var T = e.forwardRef(({ className: e, ...n }, r) => /* @__PURE__ */ p(t.Label, {
	ref: r,
	className: f("px-2 py-1.5 text-xs font-medium text-muted-foreground", e),
	...n
}));
T.displayName = t.Label.displayName;
var E = e.forwardRef(({ className: e, children: r, "data-ai-kind": i, "data-ai-label": a, ...o }, s) => {
	let c = d(a, void 0, void 0, void 0, void 0, r);
	return /* @__PURE__ */ m(t.Item, {
		ref: s,
		className: f("relative flex min-h-8 w-full min-w-0 cursor-pointer select-none items-center rounded-md py-1.5 pr-2 pl-8 text-sm wrap-anywhere outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
		"data-ai-kind": i ?? u.listItem,
		"data-ai-label": c,
		...o,
		children: [/* @__PURE__ */ p("span", {
			className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
			children: /* @__PURE__ */ p(t.ItemIndicator, { children: /* @__PURE__ */ p(n, { className: "h-4 w-4" }) })
		}), /* @__PURE__ */ p(t.ItemText, { children: r })]
	});
});
E.displayName = t.Item.displayName;
var D = e.forwardRef(({ className: e, ...n }, r) => /* @__PURE__ */ p(t.Separator, {
	ref: r,
	className: f("-mx-0.5 my-1 h-px bg-border", e),
	...n
}));
D.displayName = t.Separator.displayName;
export { _ as Select, w as SelectContent, v as SelectGroup, E as SelectItem, T as SelectLabel, C as SelectScrollDownButton, S as SelectScrollUpButton, D as SelectSeparator, x as SelectTrigger, y as SelectValue, g as selectContentDefaults, h as selectContentPositionOptions, b as selectTriggerBaseClasses };
