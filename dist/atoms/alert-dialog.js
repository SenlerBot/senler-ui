import * as e from "react";
import * as t from "@radix-ui/react-alert-dialog";
import { cn as n } from "../lib/utils/cn.js";
import { buttonVariants as r } from "./button.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/atoms/alert-dialog.tsx
var o = t.Root;
function s({ className: e, ...r }) {
	return /* @__PURE__ */ i(t.Trigger, {
		"data-slot": "alert-dialog-trigger",
		className: n("cursor-pointer", e),
		...r
	});
}
var c = t.Portal, l = e.forwardRef(({ className: e, ...r }, a) => /* @__PURE__ */ i(t.Overlay, {
	className: n("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", e),
	...r,
	ref: a
}));
l.displayName = t.Overlay.displayName;
var u = e.forwardRef(({ className: e, ...r }, o) => /* @__PURE__ */ a(c, { children: [/* @__PURE__ */ i(l, {}), /* @__PURE__ */ i("div", {
	className: "fixed inset-0 z-50 overflow-y-auto",
	children: /* @__PURE__ */ i("div", {
		className: "flex min-h-full items-center justify-center p-4",
		children: /* @__PURE__ */ i(t.Content, {
			ref: o,
			className: n("relative z-50 grid min-w-0 w-full max-w-lg grid-cols-1 gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", e),
			...r
		})
	})
})] }));
u.displayName = t.Content.displayName;
var d = ({ className: e, ...t }) => /* @__PURE__ */ i("div", {
	className: n("flex min-w-0 flex-col space-y-2 text-center sm:text-left", e),
	...t
});
d.displayName = "AlertDialogHeader";
var f = ({ className: e, ...t }) => /* @__PURE__ */ i("div", {
	className: n("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e),
	...t
});
f.displayName = "AlertDialogFooter";
var p = e.forwardRef(({ className: e, ...r }, a) => /* @__PURE__ */ i(t.Title, {
	ref: a,
	className: n("text-lg font-semibold [overflow-wrap:anywhere]", e),
	...r
}));
p.displayName = t.Title.displayName;
var m = e.forwardRef(({ className: e, ...r }, a) => /* @__PURE__ */ i(t.Description, {
	ref: a,
	className: n("text-sm text-muted-foreground [overflow-wrap:anywhere]", e),
	...r
}));
m.displayName = t.Description.displayName;
var h = e.forwardRef(({ className: e, ...a }, o) => /* @__PURE__ */ i(t.Action, {
	ref: o,
	className: n(r(), e),
	...a
}));
h.displayName = t.Action.displayName;
var g = e.forwardRef(({ className: e, ...a }, o) => /* @__PURE__ */ i(t.Cancel, {
	ref: o,
	className: n(r({ variant: "outline" }), "mt-2 sm:mt-0", e),
	...a
}));
g.displayName = t.Cancel.displayName;
export { o as AlertDialog, h as AlertDialogAction, g as AlertDialogCancel, u as AlertDialogContent, m as AlertDialogDescription, f as AlertDialogFooter, d as AlertDialogHeader, l as AlertDialogOverlay, c as AlertDialogPortal, p as AlertDialogTitle, s as AlertDialogTrigger };
