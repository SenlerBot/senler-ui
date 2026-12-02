import "react";
import * as e from "@radix-ui/react-scroll-area";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/atoms/scroll-area.tsx
function i({ className: i, children: o, ...s }) {
	return /* @__PURE__ */ r(e.Root, {
		"data-slot": "scroll-area",
		className: t("relative", i),
		...s,
		children: [
			/* @__PURE__ */ n(e.Viewport, {
				"data-slot": "scroll-area-viewport",
				className: "focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1",
				children: o
			}),
			/* @__PURE__ */ n(a, {}),
			/* @__PURE__ */ n(e.Corner, {})
		]
	});
}
function a({ className: r, orientation: i = "vertical", ...a }) {
	return /* @__PURE__ */ n(e.ScrollAreaScrollbar, {
		"data-slot": "scroll-area-scrollbar",
		orientation: i,
		className: t("flex touch-none p-px transition-colors select-none", i === "vertical" && "h-full w-2.5 border-l border-l-transparent", i === "horizontal" && "h-2.5 flex-col border-t border-t-transparent", r),
		...a,
		children: /* @__PURE__ */ n(e.ScrollAreaThumb, {
			"data-slot": "scroll-area-thumb",
			className: "bg-border relative flex-1 rounded-full"
		})
	});
}
export { i as ScrollArea, a as ScrollBar };
