import "react";
import * as e from "@radix-ui/react-popover";
import { overlayGlassSurfaceClassName as t, overlayLayerClassName as n, overlayMotionClassName as r, overlaySideAnimationClassName as i, overlaySolidSurfaceClassName as a, overlayStateAnimationClassName as o } from "../lib/overlay-styles.js";
import { cn as s } from "../lib/utils/cn.js";
import { jsx as c } from "react/jsx-runtime";
// src/atoms/popover.tsx
function l({ ...t }) {
	return /* @__PURE__ */ c(e.Root, {
		"data-slot": "popover",
		...t
	});
}
function u({ className: t, ...n }) {
	return /* @__PURE__ */ c(e.Trigger, {
		"data-slot": "popover-trigger",
		className: s("cursor-pointer", t),
		...n
	});
}
function d({ className: l, align: u = "center", sideOffset: d = 4, surface: f = "solid", ...p }) {
	return /* @__PURE__ */ c(e.Portal, { children: /* @__PURE__ */ c(e.Content, {
		"data-slot": "popover-content",
		align: u,
		sideOffset: d,
		className: s(f === "glass" ? t : a, n, "origin-(--radix-popover-content-transform-origin)", o, i, r, l),
		...p
	}) });
}
function f({ ...t }) {
	return /* @__PURE__ */ c(e.Anchor, {
		"data-slot": "popover-anchor",
		...t
	});
}
export { l as Popover, f as PopoverAnchor, d as PopoverContent, u as PopoverTrigger };
