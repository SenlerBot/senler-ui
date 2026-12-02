import * as e from "react";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/progress.tsx
var r = e.forwardRef(({ className: e, value: r = 0, max: i = 100, indicatorClassName: a, ...o }, s) => {
	let c = Math.min(100, Math.max(0, r / i * 100));
	return /* @__PURE__ */ n("div", {
		ref: s,
		className: t("relative h-4 w-full overflow-hidden rounded-full bg-secondary", e),
		...o,
		children: /* @__PURE__ */ n("div", {
			className: t("h-full w-full flex-1 bg-primary transition-all duration-300 ease-in-out", a),
			style: { transform: `translateX(-${100 - c}%)` }
		})
	});
});
r.displayName = "Progress";
export { r as Progress };
