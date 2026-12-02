import "react";
import * as e from "@radix-ui/react-hover-card";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/hover-card.tsx
function r({ ...t }) {
	return /* @__PURE__ */ n(e.Root, {
		"data-slot": "hover-card",
		...t
	});
}
function i({ ...t }) {
	return /* @__PURE__ */ n(e.Trigger, {
		"data-slot": "hover-card-trigger",
		...t
	});
}
function a({ className: r, align: i = "center", sideOffset: a = 4, ...o }) {
	return /* @__PURE__ */ n(e.Portal, {
		"data-slot": "hover-card-portal",
		children: /* @__PURE__ */ n(e.Content, {
			"data-slot": "hover-card-content",
			align: i,
			sideOffset: a,
			className: t("z-[10000] w-64 origin-[--radix-hover-card-content-transform-origin]", "rounded-lg p-2 border border-border bg-popover", "shadow-md outline-hidden", "data-[state=open]:animate-in data-[state=closed]:animate-out", "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", "data-[side=bottom]:slide-in-from-top-2", "data-[side=left]:slide-in-from-right-2", "data-[side=right]:slide-in-from-left-2", "data-[side=top]:slide-in-from-bottom-2", "duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]", "will-change-transform,opacity", r),
			...o
		})
	});
}
export { a as HoverCardContent, r as HoverCardRoot, i as HoverCardTrigger };
