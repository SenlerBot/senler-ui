import { useTheme as e } from "next-themes";
import { Toaster as t, toast as n } from "sonner";
import { jsx as r } from "react/jsx-runtime";
// src/atoms/sonner.tsx
function i(n) {
	let { resolvedTheme: i } = e();
	return /* @__PURE__ */ r(t, {
		theme: i === "dark" ? "dark" : "light",
		className: "toaster group",
		closeButton: !1,
		...n
	});
}
export { i as Toaster, n as toast };
