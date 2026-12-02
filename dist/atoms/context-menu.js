import "react";
import * as e from "@radix-ui/react-context-menu";
import { CheckIcon as t, ChevronRightIcon as n, CircleIcon as r } from "lucide-react";
import { cn as i } from "../lib/utils/cn.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/atoms/context-menu.tsx
function s({ ...t }) {
	return /* @__PURE__ */ a(e.Root, {
		"data-slot": "context-menu",
		...t
	});
}
function c({ className: t, ...n }) {
	return /* @__PURE__ */ a(e.Trigger, {
		"data-slot": "context-menu-trigger",
		className: i("data-[state=open]:bg-accent", t),
		...n
	});
}
function l({ ...t }) {
	return /* @__PURE__ */ a(e.Group, {
		"data-slot": "context-menu-group",
		...t
	});
}
function u({ ...t }) {
	return /* @__PURE__ */ a(e.Portal, {
		"data-slot": "context-menu-portal",
		...t
	});
}
function d({ ...t }) {
	return /* @__PURE__ */ a(e.Sub, {
		"data-slot": "context-menu-sub",
		...t
	});
}
function f({ ...t }) {
	return /* @__PURE__ */ a(e.RadioGroup, {
		"data-slot": "context-menu-radio-group",
		...t
	});
}
function p({ className: t, inset: r, children: s, ...c }) {
	return /* @__PURE__ */ o(e.SubTrigger, {
		"data-slot": "context-menu-sub-trigger",
		"data-inset": r,
		className: i("relative flex h-8 cursor-pointer items-center px-2 py-1 m-1 rounded-sm text-sm", "text-foreground font-normal leading-none select-none outline-none", "data-[highlighted]:bg-accent data-[highlighted]:svg:text-primary", "data-[disabled]:pointer-events-none", t),
		...c,
		children: [s, /* @__PURE__ */ a(n, { className: "ml-auto" })]
	});
}
function m({ className: t, ...n }) {
	return /* @__PURE__ */ a(e.SubContent, {
		"data-slot": "context-menu-sub-content",
		className: i("min-w-[180px] bg-popover/95 backdrop-blur-md", "rounded-md border-border border p-1 z-[102] overflow-hidden", "data-[state=open]:animate-in data-[state=closed]:animate-out", "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2", "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", t),
		...n
	});
}
function h({ className: t, ...n }) {
	return /* @__PURE__ */ a(e.Portal, { children: /* @__PURE__ */ a(e.Content, {
		"data-slot": "context-menu-content",
		className: i("bg-popover/95 backdrop-blur-md backdrop-saturate-[190%] backdrop-brightness-[130%]", "rounded-md border-border border p-1 z-[102] overflow-hidden", "data-[state=open]:animate-in data-[state=closed]:animate-out", "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2", "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", t),
		...n
	}) });
}
function g({ className: t, inset: n, variant: r = "default", ...o }) {
	return /* @__PURE__ */ a(e.Item, {
		"data-slot": "context-menu-item",
		"data-inset": n,
		"data-variant": r,
		className: i("relative flex h-8 cursor-pointer items-center px-2 py-1 m-1 rounded-sm text-sm", "text-foreground font-normal leading-none select-none outline-none", "data-[highlighted]:bg-accent data-[highlighted]:svg:text-primary", "data-[disabled]:pointer-events-none", t),
		...o
	});
}
function _({ className: n, children: r, checked: s, ...c }) {
	return /* @__PURE__ */ o(e.CheckboxItem, {
		"data-slot": "context-menu-checkbox-item",
		className: i("focus:bg-accent focus:text-accent-foreground relative flex cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", n),
		checked: s,
		...c,
		children: [/* @__PURE__ */ a("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ a(e.ItemIndicator, { children: /* @__PURE__ */ a(t, { className: "size-4" }) })
		}), r]
	});
}
function v({ className: t, children: n, ...s }) {
	return /* @__PURE__ */ o(e.RadioItem, {
		"data-slot": "context-menu-radio-item",
		className: i("focus:bg-accent focus:text-accent-foreground relative flex cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t),
		...s,
		children: [/* @__PURE__ */ a("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ a(e.ItemIndicator, { children: /* @__PURE__ */ a(r, { className: "size-2 fill-current" }) })
		}), n]
	});
}
function y({ className: t, inset: n, ...r }) {
	return /* @__PURE__ */ a(e.Label, {
		"data-slot": "context-menu-label",
		"data-inset": n,
		className: i("text-foreground px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", t),
		...r
	});
}
function b({ className: t, ...n }) {
	return /* @__PURE__ */ a(e.Separator, {
		"data-slot": "context-menu-separator",
		className: i("bg-border -mx-1 my-1 h-px", t),
		...n
	});
}
function x({ className: e, ...t }) {
	return /* @__PURE__ */ a("span", {
		"data-slot": "context-menu-shortcut",
		className: i("text-muted-foreground ml-auto text-xs tracking-widest", e),
		...t
	});
}
export { s as ContextMenu, _ as ContextMenuCheckboxItem, h as ContextMenuContent, l as ContextMenuGroup, g as ContextMenuItem, y as ContextMenuLabel, u as ContextMenuPortal, f as ContextMenuRadioGroup, v as ContextMenuRadioItem, b as ContextMenuSeparator, x as ContextMenuShortcut, d as ContextMenuSub, m as ContextMenuSubContent, p as ContextMenuSubTrigger, c as ContextMenuTrigger };
