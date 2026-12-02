import * as e from "react";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/card.tsx
var r = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("div", {
	ref: i,
	className: t("rounded-lg border bg-card text-card-foreground shadow-none", e),
	...r
}));
r.displayName = "Card";
var i = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("div", {
	ref: i,
	className: t("flex flex-col space-y-1.5 p-4", e),
	...r
}));
i.displayName = "CardHeader";
var a = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("div", {
	ref: i,
	className: t("text-lg font-semibold leading-none tracking-tight", e),
	...r
}));
a.displayName = "CardTitle";
var o = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("div", {
	ref: i,
	className: t("text-sm text-muted-foreground", e),
	...r
}));
o.displayName = "CardDescription";
var s = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("div", {
	ref: i,
	className: t("p-4 pt-0", e),
	...r
}));
s.displayName = "CardContent";
var c = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("div", {
	ref: i,
	className: t("flex items-center p-4 pt-0", e),
	...r
}));
c.displayName = "CardFooter";
export { r as Card, s as CardContent, o as CardDescription, c as CardFooter, i as CardHeader, a as CardTitle };
