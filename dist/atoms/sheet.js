"use client";
import "react";
import * as e from "@radix-ui/react-dialog";
import { XIcon as t } from "lucide-react";
import { cn as n } from "../lib/utils/cn.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/atoms/sheet.tsx
function a({ ...t }) {
	return /* @__PURE__ */ r(e.Root, {
		"data-slot": "sheet",
		...t
	});
}
function o({ className: t, ...i }) {
	return /* @__PURE__ */ r(e.Trigger, {
		"data-slot": "sheet-trigger",
		className: n("cursor-pointer", t),
		...i
	});
}
function s({ className: t, ...i }) {
	return /* @__PURE__ */ r(e.Close, {
		"data-slot": "sheet-close",
		className: n("cursor-pointer", t),
		...i
	});
}
function c({ ...t }) {
	return /* @__PURE__ */ r(e.Portal, {
		"data-slot": "sheet-portal",
		...t
	});
}
function l({ className: t, ...i }) {
	return /* @__PURE__ */ r(e.Overlay, {
		"data-slot": "sheet-overlay",
		className: n("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:!pointer-events-none fixed inset-0 z-50 bg-black/50", t),
		...i
	});
}
function u({ className: a, children: o, side: s = "right", showCloseButton: u = !0, closeLabel: d = "Close", ...f }) {
	return /* @__PURE__ */ i(c, { children: [/* @__PURE__ */ r(l, {}), /* @__PURE__ */ i(e.Content, {
		"data-slot": "sheet-content",
		className: n("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:!pointer-events-none fixed z-50 flex flex-col gap-4 shadow-lg overflow-y-auto transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500", s === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm", s === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm", s === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b", s === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t", a),
		...f,
		children: [o, u && /* @__PURE__ */ i(e.Close, {
			className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 cursor-pointer rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",
			children: [/* @__PURE__ */ r(t, { className: "size-4" }), /* @__PURE__ */ r("span", {
				className: "sr-only",
				children: d
			})]
		})]
	})] });
}
function d({ className: e, ...t }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "sheet-header",
		className: n("flex flex-col gap-1.5 p-4", e),
		...t
	});
}
function f({ className: e, ...t }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "sheet-footer",
		className: n("mt-auto flex flex-col gap-2 p-4", e),
		...t
	});
}
function p({ className: t, ...i }) {
	return /* @__PURE__ */ r(e.Title, {
		"data-slot": "sheet-title",
		className: n("text-foreground font-semibold", t),
		...i
	});
}
function m({ className: t, ...i }) {
	return /* @__PURE__ */ r(e.Description, {
		"data-slot": "sheet-description",
		className: n("text-muted-foreground text-sm", t),
		...i
	});
}
export { a as Sheet, s as SheetClose, u as SheetContent, m as SheetDescription, f as SheetFooter, d as SheetHeader, p as SheetTitle, o as SheetTrigger };
