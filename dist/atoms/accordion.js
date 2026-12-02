import "react";
import * as e from "@radix-ui/react-accordion";
import { ChevronDownIcon as t } from "lucide-react";
import { AI_KIND as n, getAiLabelFallback as r } from "../lib/ai-auto-attributes.js";
import { AiRevealContextProvider as i, useAiRevealAttributes as a } from "../lib/ai-reveal-context.js";
import { cn as o } from "../lib/utils/cn.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/atoms/accordion.tsx
function l({ ...t }) {
	return /* @__PURE__ */ s(e.Root, {
		"data-slot": "accordion",
		...t
	});
}
function u({ className: t, variant: n = "list", children: r, ...a }) {
	return /* @__PURE__ */ s(i, { children: /* @__PURE__ */ s(e.Item, {
		"data-slot": "accordion-item",
		className: o(n === "card" ? "rounded-lg border" : "border-b last:border-b-0", t),
		...a,
		children: r
	}) });
}
function d({ className: i, children: l, "aria-label": u, title: d, "data-ai-kind": f, "data-ai-label": p, "data-ai-reveals-context-id": m, "data-ai-reveal-action": h, ...g }) {
	let _ = a(m, h), v = r(p, typeof u == "string" ? u : void 0, typeof d == "string" ? d : void 0, void 0, void 0, l);
	return /* @__PURE__ */ s(e.Header, {
		className: "flex",
		children: /* @__PURE__ */ c(e.Trigger, {
			"data-slot": "accordion-trigger",
			"data-ai-kind": f ?? n.button,
			"data-ai-label": v,
			"aria-label": u,
			title: d,
			..._,
			className: o("focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180", i),
			...g,
			children: [l, /* @__PURE__ */ s(t, { className: "text-muted-foreground pointer-events-none size-4 shrink-0 self-center transition-transform duration-200" })]
		})
	});
}
function f({ className: t, children: n, ...r }) {
	return /* @__PURE__ */ s(e.Content, {
		"data-slot": "accordion-content",
		className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
		...r,
		children: /* @__PURE__ */ s("div", {
			className: o("pt-0 pb-4", t),
			children: n
		})
	});
}
export { l as Accordion, f as AccordionContent, u as AccordionItem, d as AccordionTrigger };
