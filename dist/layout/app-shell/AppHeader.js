"use client";
import { Button as e } from "../../atoms/button.js";
import { cn as t } from "../../lib/utils/cn.js";
import { getLabels as n } from "./navigation.js";
import * as r from "react";
import { ChevronRightIcon as i, MenuIcon as a } from "lucide-react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/layout/app-shell/AppHeader.tsx
function c({ breadcrumbs: e, renderLink: n }) {
	return /* @__PURE__ */ o("div", {
		className: "flex min-w-0 flex-1 items-center gap-1 overflow-hidden",
		children: e.map((a, c) => {
			let l = c !== e.length - 1 && !!a.href && !!n, u = t("text-[13px] font-medium leading-4 whitespace-nowrap text-foreground transition-colors", l && "cursor-pointer hover:text-primary");
			return /* @__PURE__ */ s(r.Fragment, { children: [c > 0 ? /* @__PURE__ */ o(i, { className: "size-4 shrink-0 text-muted-foreground" }) : null, l && a.href ? n({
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
function l({ title: r, breadcrumbs: i, actions: l, renderLink: u, labels: d, onSidebarOpen: f, className: p, ...m }) {
	let h = n(d);
	return /* @__PURE__ */ s("header", {
		"data-slot": "app-header",
		className: t("shrink-0 border-b border-border bg-background", p),
		...m,
		children: [/* @__PURE__ */ s("div", {
			className: "flex h-14 min-w-0 items-center gap-2 px-4 md:hidden",
			children: [
				f ? /* @__PURE__ */ o(e, {
					type: "button",
					variant: "ghost",
					size: "icon",
					"aria-label": h.openSidebar,
					title: h.openSidebar,
					onClick: f,
					children: /* @__PURE__ */ o(a, {})
				}) : null,
				r ? /* @__PURE__ */ o("span", {
					className: "min-w-0 flex-1 truncate text-sm font-semibold text-foreground",
					children: r
				}) : null,
				l ? /* @__PURE__ */ o("div", {
					className: "ml-auto flex shrink-0 items-center gap-1",
					children: l
				}) : null
			]
		}), /* @__PURE__ */ s("div", {
			className: "hidden h-14 min-w-0 items-center gap-2 px-4 md:flex",
			children: [i?.length ? /* @__PURE__ */ o(c, {
				breadcrumbs: i,
				renderLink: u
			}) : /* @__PURE__ */ o("div", {
				className: "min-w-0 flex-1",
				children: r ? /* @__PURE__ */ o("p", {
					className: "truncate text-[13px] font-medium leading-4 text-foreground",
					children: r
				}) : null
			}), l ? /* @__PURE__ */ o("div", {
				className: "ml-auto flex shrink-0 items-center gap-2",
				children: l
			}) : null]
		})]
	});
}
export { l as AppHeader };
