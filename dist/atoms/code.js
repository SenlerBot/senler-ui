import "react";
import { Highlight as e } from "prism-react-renderer";
import { cn as t } from "../lib/utils/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/atoms/code.tsx
function r({ theme: r = i, language: a = "json", code: o = "", ...s }) {
	return /* @__PURE__ */ n(e, {
		code: o,
		language: a,
		theme: r,
		...s,
		children: ({ className: e, style: r, tokens: i, getLineProps: a, getTokenProps: o }) => /* @__PURE__ */ n("pre", {
			className: t(e, "p-4 overflow-auto rounded-lg bg-muted/50", "font-mono text-sm leading-relaxed"),
			style: r,
			children: i.map((e, t) => /* @__PURE__ */ n("div", {
				...a({ line: e }),
				children: e.map((e, r) => /* @__PURE__ */ n("span", { ...o({ token: e }) }, `token-${t}-${r}`))
			}, `line-${t}`))
		})
	});
}
var i = {
	plain: {
		color: "var(--foreground)",
		backgroundColor: "inherit"
	},
	styles: [
		{
			types: [
				"comment",
				"block-comment",
				"prolog",
				"doctype",
				"cdata"
			],
			style: {
				color: "var(--muted-foreground)",
				fontStyle: "italic"
			}
		},
		{
			types: [
				"keyword",
				"control",
				"directive",
				"unit"
			],
			style: { color: "#8F2CE7" }
		},
		{
			types: [
				"string",
				"char",
				"template-string",
				"attr-value"
			],
			style: { color: "#006656" }
		},
		{
			types: [
				"number",
				"boolean",
				"constant"
			],
			style: { color: "#1F66A3" }
		},
		{
			types: ["function", "builtin"],
			style: { color: "#B5500B" }
		},
		{
			types: [
				"tag",
				"selector",
				"attr-name"
			],
			style: { color: "#8F2CE7" }
		},
		{
			types: ["variable", "property"],
			style: { color: "#C24100" }
		},
		{
			types: [
				"operator",
				"punctuation",
				"symbol"
			],
			style: { color: "var(--foreground)" }
		},
		{
			types: ["class-name", "maybe-class-name"],
			style: { color: "#1F66A3" }
		}
	]
};
export { r as CodeBlock };
