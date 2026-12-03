import * as e from "react";
import { AI_KIND as t, getAiLabelFallback as n } from "../lib/ai-auto-attributes.js";
import { cn as r } from "../lib/utils/cn.js";
import { jsx as i } from "react/jsx-runtime";
// src/atoms/textarea.tsx
var a = e.forwardRef(({ className: e, placeholder: a, readOnly: o, onKeyDown: s, "aria-label": c, title: l, name: u, "data-ai-kind": d, "data-ai-label": f, ...p }, m) => {
	let h = n(f, typeof c == "string" ? c : void 0, typeof l == "string" ? l : void 0, a, u);
	return /* @__PURE__ */ i("textarea", {
		ref: m,
		"data-slot": "textarea",
		"data-ai-kind": d ?? t.field,
		"data-ai-label": h,
		placeholder: a,
		"aria-label": c,
		title: l,
		name: u,
		readOnly: o,
		onKeyDown: o ? (e) => {
			s?.(e), !e.ctrlKey && !e.metaKey || e.altKey || e.shiftKey || e.code !== "KeyA" && e.key.toLowerCase() !== "a" || e.defaultPrevented || (e.preventDefault(), e.currentTarget.select());
		} : s,
		className: r("border-input-border placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 flex field-sizing-content min-h-16 w-full min-w-0 resize-none rounded-md border bg-transparent px-3 py-2 text-base outline-none disabled:cursor-not-allowed disabled:border-input disabled:opacity-50 md:text-sm", "focus-visible:input-focus-ring aria-invalid:input-error-ring", e),
		...p
	});
});
a.displayName = "Textarea";
export { a as Textarea };
