import "react";
import * as e from "@radix-ui/react-announce";
import { cva as t } from "class-variance-authority";
import { cn as n } from "../lib/utils/cn.js";
import { jsx as r } from "react/jsx-runtime";
// src/atoms/announce.tsx
var i = t("rounded-md text-sm/4 font-medium", {
	variants: {
		color: {
			grey: "bg-secondary",
			error: "border text-destructive border-border"
		},
		size: { small: "px-2 py-2" }
	},
	defaultVariants: {
		color: "grey",
		size: "small"
	}
});
function a({ className: t, color: a, size: o, asChild: s = !1, ...c }) {
	return /* @__PURE__ */ r(e.Root, {
		asChild: s,
		"data-slot": "announce",
		className: n(i({
			color: a,
			size: o,
			className: t
		})),
		...c
	});
}
export { a as Announce, i as announceVariants };
