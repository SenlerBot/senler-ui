import { cva as e } from "class-variance-authority";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/empty.tsx
function r({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty",
		className: t("flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg border-dashed p-6 text-center text-balance md:p-12", e),
		...r
	});
}
function i({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-header",
		className: t("flex max-w-sm flex-col items-center gap-2 text-center", e),
		...r
	});
}
var a = e("flex shrink-0 items-center justify-center mb-2 [&_svg]:pointer-events-none [&_svg]:shrink-0", {
	variants: { variant: {
		default: "bg-transparent",
		icon: "bg-muted text-foreground flex size-10 shrink-0 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-6"
	} },
	defaultVariants: { variant: "default" }
});
function o({ className: e, variant: r = "default", ...i }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-icon",
		"data-variant": r,
		className: t(a({
			variant: r,
			className: e
		})),
		...i
	});
}
function s({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-title",
		className: t("text-md font-medium tracking-tight", e),
		...r
	});
}
function c({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-description",
		className: t("text-muted-foreground [&>a:hover]:text-primary text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4", e),
		...r
	});
}
function l({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-content",
		className: t("flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance", e),
		...r
	});
}
export { r as Empty, l as EmptyContent, c as EmptyDescription, i as EmptyHeader, o as EmptyMedia, s as EmptyTitle };
