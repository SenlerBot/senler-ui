import * as e from "react";
import * as t from "@radix-ui/react-checkbox";
import { Check as n } from "lucide-react";
import { AI_KIND as r, getAiLabelFallback as i } from "../lib/ai-auto-attributes.js";
import { cn as a } from "../lib/utils/cn.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/atoms/checkbox.tsx
function c({ className: c, label: l, tooltip: u, id: d, "aria-label": f, title: p, name: m, "data-ai-kind": h, "data-ai-label": g, ..._ }) {
	let v = e.useId(), y = d || v, b = i(g, typeof f == "string" ? f : void 0, typeof p == "string" ? p : void 0, void 0, m, l);
	return /* @__PURE__ */ s("div", {
		className: "flex min-w-0 items-center",
		children: [/* @__PURE__ */ s("div", {
			className: "flex min-w-0",
			children: [/* @__PURE__ */ o(t.Root, {
				id: y,
				"data-slot": "checkbox",
				"data-ai-kind": h ?? r.field,
				"data-ai-label": b,
				"aria-label": f,
				title: p,
				name: m,
				className: a("peer size-4 shrink-0 rounded border shadow-xs transition-all outline-none cursor-pointer", "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary", "data-[state=unchecked]:bg-muted data-[state=unchecked]:border-border", "hover:border-primary", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "disabled:cursor-not-allowed disabled:opacity-50", c),
				..._,
				children: /* @__PURE__ */ o(t.Indicator, {
					"data-slot": "checkbox-indicator",
					className: "flex items-center justify-center text-current",
					children: /* @__PURE__ */ o(n, { className: "size-3.5 stroke-[3]" })
				})
			}), l && /* @__PURE__ */ o("label", {
				htmlFor: y,
				className: "ml-2 min-w-0 text-sm leading-4 cursor-pointer select-none [overflow-wrap:anywhere]",
				children: l
			})]
		}), u && /* @__PURE__ */ o("div", {
			className: "ml-2 shrink-0",
			children: u
		})]
	});
}
export { c as CheckBox };
