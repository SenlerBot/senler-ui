import * as e from "react";
import { cva as t } from "class-variance-authority";
import { cn as n } from "../lib/utils/cn.js";
import { jsx as r } from "react/jsx-runtime";
// src/atoms/link.tsx
var i = t("flex cursor-pointer items-center gap-1.5 leading-normal text-primary text-sm transition-colors", {
	variants: {
		hover: {
			text: "hover:text-accent-foreground",
			block: "hover:bg-accent hover:text-accent-foreground rounded-md",
			none: ""
		},
		disabled: { true: "text-muted-foreground pointer-events-none opacity-70 [&_svg]:text-muted-foreground" },
		underline: { true: "underline" },
		color: {
			main: "text-primary [&_svg]:text-primary",
			none: "text-inherit"
		}
	},
	defaultVariants: {
		color: "main",
		hover: "text"
	}
}), a = e.forwardRef(({ className: e, hover: t, disabled: a, underline: o, color: s, ...c }, l) => /* @__PURE__ */ r("a", {
	className: n(i({
		hover: t,
		disabled: a,
		underline: o,
		color: s,
		className: e
	})),
	ref: l,
	...c
}));
a.displayName = "Link";
export { a as Link, i as linkVariants };
