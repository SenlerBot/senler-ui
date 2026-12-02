import * as e from "react";
import * as t from "@radix-ui/react-dropdown-menu";
import { CheckIcon as n, ChevronRightIcon as r, CircleIcon as i } from "lucide-react";
import { overlayLayerClassName as a, overlayMotionClassName as o, overlaySideAnimationClassName as s, overlaySolidSurfaceClassName as c, overlayStateAnimationClassName as l } from "../lib/overlay-styles.js";
import { AI_KIND as u, getAiLabelFallback as d } from "../lib/ai-auto-attributes.js";
import { cn as f } from "../lib/utils/cn.js";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
// src/atoms/dropdown-menu.tsx
function h({ modal: e = !1, ...n }) {
	return /* @__PURE__ */ p(t.Root, {
		"data-slot": "dropdown-menu",
		modal: e,
		...n
	});
}
function g({ ...e }) {
	return /* @__PURE__ */ p(t.Portal, {
		"data-slot": "dropdown-menu-portal",
		...e
	});
}
function _({ className: e, children: n, "aria-label": r, title: i, "data-ai-kind": a, "data-ai-label": o, ...s }) {
	let c = d(o, typeof r == "string" ? r : void 0, typeof i == "string" ? i : void 0, void 0, void 0, n);
	return /* @__PURE__ */ p(t.Trigger, {
		className: f("cursor-pointer focus-visible:outline-none", e),
		"data-slot": "dropdown-menu-trigger",
		"data-ai-kind": a ?? u.button,
		"data-ai-label": c,
		"aria-label": r,
		title: i,
		...s,
		children: n
	});
}
function v({ className: e, sideOffset: n = 4, ...r }, i) {
	return /* @__PURE__ */ p(t.Portal, { children: /* @__PURE__ */ p(t.Content, {
		ref: i,
		"data-slot": "dropdown-menu-content",
		sideOffset: n,
		className: f("min-w-[8rem] p-0.5 text-sm", c, a, "origin-(--radix-dropdown-menu-content-transform-origin)", l, s, o, e),
		...r
	}) });
}
function y({ ...e }) {
	return /* @__PURE__ */ p(t.Group, {
		"data-slot": "dropdown-menu-group",
		...e
	});
}
function b({ className: e, children: n, "data-ai-kind": r, "data-ai-label": i, ...a }) {
	let o = d(i, void 0, void 0, void 0, void 0, n);
	return /* @__PURE__ */ p(t.Item, {
		"data-slot": "dropdown-menu-item",
		"data-ai-kind": r ?? u.button,
		"data-ai-label": o,
		className: f("relative flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5", "text-popover-foreground", "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground focus-visible:outline-none", "[&_svg]:shrink-0 [&_svg]:text-muted-foreground", e),
		...a,
		children: n
	});
}
function x({ className: e, children: r, checked: i, "data-ai-kind": a, "data-ai-label": o, ...s }) {
	let c = d(o, void 0, void 0, void 0, void 0, r);
	return /* @__PURE__ */ m(t.CheckboxItem, {
		"data-slot": "dropdown-menu-checkbox-item",
		"data-ai-kind": a ?? u.field,
		"data-ai-label": c,
		className: f("relative flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-md py-1.5 pr-2 pl-8 text-sm outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4", e),
		checked: i,
		...s,
		children: [/* @__PURE__ */ p("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ p(t.ItemIndicator, { children: /* @__PURE__ */ p(n, { className: "size-4" }) })
		}), r]
	});
}
function S({ ...e }) {
	return /* @__PURE__ */ p(t.RadioGroup, {
		"data-slot": "dropdown-menu-radio-group",
		...e
	});
}
function C({ className: e, children: n, "data-ai-kind": r, "data-ai-label": a, ...o }) {
	let s = d(a, void 0, void 0, void 0, void 0, n);
	return /* @__PURE__ */ m(t.RadioItem, {
		"data-slot": "dropdown-menu-radio-item",
		"data-ai-kind": r ?? u.field,
		"data-ai-label": s,
		className: f("relative flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-md py-1.5 pr-2 pl-8 text-sm outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4", e),
		...o,
		children: [/* @__PURE__ */ p("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ p(t.ItemIndicator, { children: /* @__PURE__ */ p(i, { className: "size-2 fill-current" }) })
		}), n]
	});
}
function w({ className: e, inset: n, ...r }) {
	return /* @__PURE__ */ p(t.Label, {
		"data-slot": "dropdown-menu-label",
		"data-inset": n,
		className: f("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", e),
		...r
	});
}
function T({ className: e, ...n }) {
	return /* @__PURE__ */ p(t.Separator, {
		"data-slot": "dropdown-menu-separator",
		className: f("bg-border -mx-1 my-1 h-px", e),
		...n
	});
}
function E({ className: e, ...t }) {
	return /* @__PURE__ */ p("span", {
		"data-slot": "dropdown-menu-shortcut",
		className: f("text-muted-foreground ml-auto text-xs tracking-widest", e),
		...t
	});
}
function D({ ...e }) {
	return /* @__PURE__ */ p(t.Sub, {
		"data-slot": "dropdown-menu-sub",
		...e
	});
}
function O({ className: e, inset: n, children: i, ...a }) {
	return /* @__PURE__ */ m(t.SubTrigger, {
		"data-slot": "dropdown-menu-sub-trigger",
		"data-inset": n,
		className: f("flex min-h-8 cursor-pointer select-none items-center rounded-md px-2 py-1.5 text-sm outline-hidden focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-[inset]:pl-8", "[&_svg]:text-muted-foreground", e),
		...a,
		children: [i, /* @__PURE__ */ p(r, { className: "ml-auto size-4 text-muted-foreground" })]
	});
}
function k({ className: e, ...n }) {
	return /* @__PURE__ */ p(t.SubContent, {
		"data-slot": "dropdown-menu-sub-content",
		className: f("min-w-[8rem] p-0.5", c, a, "origin-(--radix-dropdown-menu-content-transform-origin)", l, s, o, e),
		...n
	});
}
var A = e.forwardRef(v);
A.displayName = "DropdownMenuContent";
export { x as DropdownMenuCheckboxItem, A as DropdownMenuContent, y as DropdownMenuGroup, b as DropdownMenuItem, w as DropdownMenuLabel, g as DropdownMenuPortal, S as DropdownMenuRadioGroup, C as DropdownMenuRadioItem, h as DropdownMenuRoot, T as DropdownMenuSeparator, E as DropdownMenuShortcut, D as DropdownMenuSub, k as DropdownMenuSubContent, O as DropdownMenuSubTrigger, _ as DropdownMenuTrigger };
