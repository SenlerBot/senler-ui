import * as e from "@radix-ui/react-collapsible";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/collapsible.tsx
function r({ ...t }) {
	return /* @__PURE__ */ n(e.Root, {
		"data-slot": "collapsible",
		...t
	});
}
function i({ className: r, ...i }) {
	return /* @__PURE__ */ n(e.CollapsibleTrigger, {
		"data-slot": "collapsible-trigger",
		className: t("cursor-pointer", r),
		...i
	});
}
function a({ ...t }) {
	return /* @__PURE__ */ n(e.CollapsibleContent, {
		"data-slot": "collapsible-content",
		...t
	});
}
export { r as Collapsible, a as CollapsibleContent, i as CollapsibleTrigger };
