import * as e from "react";
import * as t from "@radix-ui/react-menubar";
import { CheckIcon as n, ChevronRightIcon as r, CircleIcon as i } from "lucide-react";
import { cn as a } from "../lib/utils/cn.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/atoms/menubar.tsx
function c({ ...e }) {
	return /* @__PURE__ */ o(t.Root, {
		"data-slot": "menubar",
		...e
	});
}
function l({ ...e }) {
	return /* @__PURE__ */ o(t.Menu, {
		"data-slot": "menubar-menu",
		...e
	});
}
function u({ ...e }) {
	return /* @__PURE__ */ o(t.Group, {
		"data-slot": "menubar-group",
		...e
	});
}
function d({ ...e }) {
	return /* @__PURE__ */ o(t.Portal, {
		"data-slot": "menubar-portal",
		...e
	});
}
function f({ ...e }) {
	return /* @__PURE__ */ o(t.RadioGroup, {
		"data-slot": "menubar-radio-group",
		...e
	});
}
function p({ className: e, ...n }, r) {
	return /* @__PURE__ */ o(t.Trigger, {
		ref: r,
		"data-slot": "menubar-trigger",
		className: a("cursor-pointer bg-transparent", e),
		...n
	});
}
function m({ className: e, align: n = "center", sideOffset: r = 4, ...i }) {
	return /* @__PURE__ */ o(d, { children: /* @__PURE__ */ o(t.Content, {
		"data-slot": "menubar-content",
		align: n,
		sideOffset: r,
		className: a("bg-card rounded-[6px] shadow-[0px_16px_16px_rgba(0,0,0,0.16)] overflow-hidden py-1 border border-border will-change-transform will-change-opacity z-9999", e),
		...i
	}) });
}
function h({ className: e, ...n }) {
	return /* @__PURE__ */ o(t.Item, {
		"data-slot": "menubar-item",
		className: a("text-[13px] leading-none text-foreground rounded-[3px] flex h-8 cursor-pointer items-center justify-between px-1.5 mx-1 relative select-none outline-none data-[highlighted]:bg-accent data-[highlighted]:[&_svg]:text-primary data-[disabled]:pointer-events-none", e),
		...n
	});
}
function g({ className: e, children: r, checked: i, ...c }) {
	return /* @__PURE__ */ s(t.CheckboxItem, {
		"data-slot": "menubar-checkbox-item",
		className: a("focus:bg-accent focus:text-accent-foreground relative flex cursor-pointer items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		checked: i,
		...c,
		children: [/* @__PURE__ */ o("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ o(t.ItemIndicator, { children: /* @__PURE__ */ o(n, { className: "size-4" }) })
		}), r]
	});
}
function _({ className: e, children: n, ...r }) {
	return /* @__PURE__ */ s(t.RadioItem, {
		"data-slot": "menubar-radio-item",
		className: a("focus:bg-accent focus:text-accent-foreground relative flex cursor-pointer items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...r,
		children: [/* @__PURE__ */ o("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ o(t.ItemIndicator, { children: /* @__PURE__ */ o(i, { className: "size-2 fill-current" }) })
		}), n]
	});
}
function v({ className: e, inset: n, ...r }) {
	return /* @__PURE__ */ o(t.Label, {
		"data-slot": "menubar-label",
		"data-inset": n,
		className: a("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", e),
		...r
	});
}
function y({ className: e, ...n }) {
	return /* @__PURE__ */ o(t.Separator, {
		"data-slot": "menubar-separator",
		className: a("bg-border -mx-1 my-1 h-px", e),
		...n
	});
}
function b({ className: e, ...t }) {
	return /* @__PURE__ */ o("span", {
		"data-slot": "menubar-shortcut",
		className: a("text-muted-foreground ml-auto text-xs tracking-widest", e),
		...t
	});
}
function x({ ...e }) {
	return /* @__PURE__ */ o(t.Sub, {
		"data-slot": "menubar-sub",
		...e
	});
}
function S({ className: e, inset: n, children: i, ...c }) {
	return /* @__PURE__ */ s(t.SubTrigger, {
		"data-slot": "menubar-sub-trigger",
		"data-inset": n,
		className: a("focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[inset]:pl-8", e),
		...c,
		children: [i, /* @__PURE__ */ o(r, { className: "ml-auto h-4 w-4" })]
	});
}
function C({ className: e, ...n }) {
	return /* @__PURE__ */ o(t.SubContent, {
		"data-slot": "menubar-sub-content",
		className: a("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg", e),
		...n
	});
}
var w = e.forwardRef(p);
w.displayName = "MenubarTrigger";
export { c as Menubar, g as MenubarCheckboxItem, m as MenubarContent, u as MenubarGroup, h as MenubarItem, v as MenubarLabel, l as MenubarMenu, d as MenubarPortal, f as MenubarRadioGroup, _ as MenubarRadioItem, y as MenubarSeparator, b as MenubarShortcut, x as MenubarSub, C as MenubarSubContent, S as MenubarSubTrigger, w as MenubarTrigger };
