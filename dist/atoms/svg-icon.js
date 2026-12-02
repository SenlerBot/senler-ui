import { cva as e } from "class-variance-authority";
import "react";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/svg-icon.tsx
var r = e("select-none inline-flex flex-shrink-0 align-middle w-full h-full", {
	variants: {
		color: {
			none: "text-inherit [&>svg]:text-inherit",
			primary: "text-primary [&>svg]:text-primary",
			secondary: "text-muted-foreground [&>svg]:text-muted-foreground",
			tertiary: "text-muted-foreground [&>svg]:text-muted-foreground"
		},
		size: {
			xs: "w-3 h-3",
			sm: "w-4 h-4",
			md: "w-[18px] h-[18px]",
			lg: "w-6 h-6"
		}
	},
	defaultVariants: {
		size: "sm",
		color: "secondary"
	}
});
function i({ className: e, color: i, size: a, children: o, ...s }) {
	return /* @__PURE__ */ n("span", {
		className: t(r({
			color: i,
			size: a,
			className: e
		}), "[&>svg]:w-full [&>svg]:h-full [&>svg]:min-w-full [&>svg]:min-h-full"),
		...s,
		children: o
	});
}
export { i as SvgIcon };
