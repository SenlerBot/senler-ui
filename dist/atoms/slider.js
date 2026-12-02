import * as e from "@radix-ui/react-slider";
import * as t from "react";
import { cn as n } from "../lib/utils/cn.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/atoms/slider.tsx
var a = t.forwardRef(({ className: t, ...a }, o) => /* @__PURE__ */ i(e.Root, {
	ref: o,
	className: n("relative flex w-full cursor-pointer touch-none select-none items-center", t),
	...a,
	children: [/* @__PURE__ */ r(e.Track, {
		className: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary",
		children: /* @__PURE__ */ r(e.Range, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ r(e.Thumb, { className: "block h-5 w-5 cursor-pointer rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" })]
}));
a.displayName = e.Root.displayName;
export { a as Slider };
