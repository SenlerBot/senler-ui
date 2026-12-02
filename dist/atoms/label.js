import * as e from "react";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/label.tsx
var r = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("label", {
	ref: i,
	className: t("block font-medium text-foreground", e),
	...r
}));
r.displayName = "Label";
export { r as Label };
