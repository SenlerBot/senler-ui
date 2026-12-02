import * as e from "react";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/visually-hidden.tsx
var r = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("span", {
	ref: i,
	className: t("absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0", e),
	style: {
		clip: "rect(0, 0, 0, 0)",
		clipPath: "inset(50%)"
	},
	...r
}));
r.displayName = "VisuallyHidden";
export { r as VisuallyHidden };
