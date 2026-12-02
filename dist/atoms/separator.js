import "react";
import * as e from "@radix-ui/react-separator";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/separator.tsx
function r({ className: r, orientation: i = "horizontal", decorative: a = !0, ...o }) {
	return /* @__PURE__ */ n(e.Root, {
		"data-slot": "separator",
		decorative: a,
		orientation: i,
		className: t("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", r),
		...o
	});
}
export { r as Separator };
