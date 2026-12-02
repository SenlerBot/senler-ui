import * as e from "react";
import * as t from "@radix-ui/react-radio-group";
import { Circle as n } from "lucide-react";
import { cn as r } from "../lib/utils/cn.js";
import { jsx as i } from "react/jsx-runtime";
// src/atoms/radio-group.tsx
var a = e.forwardRef(({ className: e, ...n }, a) => /* @__PURE__ */ i(t.Root, {
	className: r("grid gap-2", e),
	...n,
	ref: a
}));
a.displayName = t.Root.displayName;
var o = e.forwardRef(({ className: e, ...a }, o) => /* @__PURE__ */ i(t.Item, {
	ref: o,
	className: r("aspect-square h-4 w-4 rounded-full border border-border text-primary ring-offset-background", "cursor-pointer", "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", "disabled:cursor-not-allowed disabled:opacity-50", e),
	...a,
	children: /* @__PURE__ */ i(t.Indicator, {
		className: "flex items-center justify-center",
		children: /* @__PURE__ */ i(n, { className: "h-2.5 w-2.5 fill-current text-current" })
	})
}));
o.displayName = t.Item.displayName;
export { a as RadioGroup, o as RadioGroupItem };
