"use client";
import * as e from "react";
import { ChevronRightIcon as t, MenuIcon as n } from "lucide-react";
import { Button as r } from "../../atoms/button.js";
import { cn as i } from "../../lib/utils/cn.js";
import { getLabels as a } from "./navigation.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/layout/app-shell/AppHeader.tsx
function c({ breadcrumbs: n, renderLink: r }) {
	return /* @__PURE__ */ o("div", {
		className: "flex min-w-0 flex-1 items-center gap-1 overflow-hidden",
		children: n.map((a, c) => {
			let l = c !== n.length - 1 && !!a.href && !!r, u = i("text-[13px] font-medium leading-4 whitespace-nowrap text-foreground transition-colors", l && "cursor-pointer hover:text-primary");
			return /* @__PURE__ */ s(e.Fragment, { children: [c > 0 ? /* @__PURE__ */ o(t, { className: "size-4 shrink-0 text-muted-foreground" }) : null, l && a.href ? r({
				breadcrumb: a,
				href: a.href,
				className: u,
				children: a.label,
				title: a.title,
				onClick: () => a.onSelect?.()
			}) : /* @__PURE__ */ o("p", {
				className: u,
				title: a.title,
				children: a.label
			})] }, a.id);
		})
	});
}
function l({ title: e, breadcrumbs: t, actions: l, renderLink: u, labels: d, onSidebarOpen: f, className: p, ...m }) {
	let h = a(d);
	return /* @__PURE__ */ s("header", {
		"data-slot": "app-header",
		className: i("shrink-0 border-b border-border bg-background", p),
		...m,
		children: [/* @__PURE__ */ s("div", {
			className: "flex h-14 min-w-0 items-center gap-2 px-4 md:hidden",
			children: [
				f ? /* @__PURE__ */ o(r, {
					type: "button",
					variant: "ghost",
					size: "icon",
					"aria-label": h.openSidebar,
					title: h.openSidebar,
					onClick: f,
					children: /* @__PURE__ */ o(n, {})
				}) : null,
				e ? /* @__PURE__ */ o("span", {
					className: "min-w-0 flex-1 truncate text-sm font-semibold text-foreground",
					children: e
				}) : null,
				l ? /* @__PURE__ */ o("div", {
					className: "ml-auto flex shrink-0 items-center gap-1",
					children: l
				}) : null
			]
		}), /* @__PURE__ */ s("div", {
			className: "hidden h-14 min-w-0 items-center gap-2 px-4 md:flex",
			children: [t?.length ? /* @__PURE__ */ o(c, {
				breadcrumbs: t,
				renderLink: u
			}) : /* @__PURE__ */ o("div", {
				className: "min-w-0 flex-1",
				children: e ? /* @__PURE__ */ o("p", {
					className: "truncate text-[13px] font-medium leading-4 text-foreground",
					children: e
				}) : null
			}), l ? /* @__PURE__ */ o("div", {
				className: "ml-auto flex shrink-0 items-center gap-2",
				children: l
			}) : null]
		})]
	});
}
export { l as AppHeader };
