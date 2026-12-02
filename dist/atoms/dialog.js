import * as e from "react";
import * as t from "@radix-ui/react-dialog";
import { XIcon as n } from "lucide-react";
import { cn as r } from "../lib/utils/cn.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/atoms/dialog.tsx
var o = { showCloseButton: !0 };
function s({ ...e }) {
	return /* @__PURE__ */ i(t.Root, {
		"data-slot": "dialog",
		"data-no-dnd": !0,
		...e
	});
}
function c({ className: e, ...n }) {
	return /* @__PURE__ */ i(t.Trigger, {
		"data-slot": "dialog-trigger",
		className: r("cursor-pointer", e),
		...n
	});
}
function l({ ...e }) {
	return /* @__PURE__ */ i(t.Portal, {
		"data-slot": "dialog-portal",
		...e
	});
}
function u({ className: e, ...n }) {
	return /* @__PURE__ */ i(t.Close, {
		"data-slot": "dialog-close",
		className: r("cursor-pointer", e),
		...n
	});
}
var d = e.forwardRef(({ className: e, ...n }, a) => /* @__PURE__ */ i(t.Overlay, {
	ref: a,
	"data-slot": "dialog-overlay",
	"data-no-dnd": !0,
	style: { backgroundColor: "rgba(0, 0, 0, 0.5)" },
	className: r("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50", e),
	...n
}));
d.displayName = t.Overlay.displayName;
var f = e.forwardRef(({ className: e, children: s, showCloseButton: c = o.showCloseButton, closeLabel: u = "Close", ...f }, p) => /* @__PURE__ */ a(l, {
	"data-slot": "dialog-portal",
	children: [/* @__PURE__ */ i(d, {}), /* @__PURE__ */ i(t.Content, {
		ref: p,
		"data-slot": "dialog-content",
		className: "fixed inset-0 z-50 overflow-y-auto data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200",
		...f,
		children: /* @__PURE__ */ a("div", {
			className: "relative flex min-h-full items-center justify-center p-4",
			children: [/* @__PURE__ */ i(t.Close, {
				asChild: !0,
				children: /* @__PURE__ */ i("div", {
					className: "absolute inset-0",
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ a("div", {
				className: r("bg-background relative z-10 grid min-w-0 w-full grid-cols-1 gap-4 rounded-lg border p-4 shadow-lg sm:max-w-lg", e),
				children: [s, c && /* @__PURE__ */ i(t.Close, {
					"data-slot": "dialog-close",
					className: "absolute top-3 right-3 cursor-pointer rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none",
					asChild: !0,
					children: /* @__PURE__ */ a("button", {
						type: "button",
						className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-muted",
						children: [/* @__PURE__ */ i(n, { className: "h-4 w-4" }), /* @__PURE__ */ i("span", {
							className: "sr-only",
							children: u
						})]
					})
				})]
			})]
		})
	})]
}));
f.displayName = t.Content.displayName;
function p({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "dialog-header",
		className: r("flex min-w-0 flex-col gap-2 text-center sm:text-left", e),
		...t
	});
}
function m({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "dialog-footer",
		className: r("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", e),
		...t
	});
}
function h({ className: e, ...n }) {
	return /* @__PURE__ */ i(t.Title, {
		"data-slot": "dialog-title",
		className: r("text-lg leading-none font-medium [overflow-wrap:anywhere]", e),
		...n
	});
}
function g({ className: e, ...n }) {
	return /* @__PURE__ */ i(t.Description, {
		"data-slot": "dialog-description",
		className: r("text-muted-foreground text-sm [overflow-wrap:anywhere]", e),
		...n
	});
}
export { u as DialogClose, f as DialogContent, g as DialogDescription, m as DialogFooter, p as DialogHeader, d as DialogOverlay, l as DialogPortal, s as DialogRoot, h as DialogTitle, c as DialogTrigger, o as dialogContentDefaults };
