import { cn as e } from "../lib/utils/cn.js";
import { cva as t } from "class-variance-authority";
import { jsx as n } from "react/jsx-runtime";
// src/layout/section.tsx
var r = t("", {
	variants: { border: {
		true: "border border-border rounded-lg",
		false: ""
	} },
	defaultVariants: { border: !1 }
});
function i({ border: t, className: i, ...a }) {
	return /* @__PURE__ */ n("section", {
		className: e(r({
			border: t,
			className: i
		})),
		...a
	});
}
export { i as LayoutSection };
