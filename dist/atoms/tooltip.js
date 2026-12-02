import "react";
import * as e from "@radix-ui/react-tooltip";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/tooltip.tsx
function r({ delayDuration: t = 350, ...r }) {
	return /* @__PURE__ */ n(e.Provider, {
		"data-slot": "tooltip-provider",
		delayDuration: t,
		...r
	});
}
function i({ ...t }) {
	return /* @__PURE__ */ n(r, { children: /* @__PURE__ */ n(e.Root, {
		"data-slot": "tooltip",
		...t
	}) });
}
function a({ ...t }) {
	return /* @__PURE__ */ n(e.Trigger, {
		"data-slot": "tooltip-trigger",
		...t
	});
}
function o({ className: r, sideOffset: i = 5, children: a, ...o }) {
	return /* @__PURE__ */ n(e.Portal, { children: /* @__PURE__ */ n(e.Content, {
		"data-slot": "tooltip-content",
		sideOffset: i,
		className: t("max-w-[320px] rounded-lg px-2 py-1 leading-6 text-xs", "bg-card border border-border", "shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px]", "duration-100 ease-[cubic-bezier(0.16,1,0.3,1)]", "will-change-transform,opacity z-[9999]", "animate-in fade-in-0 zoom-in-95", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", r),
		...o,
		children: a
	}) });
}
export { i as Tooltip, o as TooltipContent, r as TooltipProvider, a as TooltipTrigger };
