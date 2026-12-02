import { Loader2Icon as e } from "lucide-react";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/spinner.tsx
function r({ className: r, "aria-label": i = "Loading", ...a }) {
	return /* @__PURE__ */ n(e, {
		role: "status",
		"aria-label": i,
		className: t("size-4 animate-spin text-primary", r),
		...a
	});
}
export { r as Spinner };
