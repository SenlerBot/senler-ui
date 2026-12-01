"use client";
import { ScrollArea as e } from "../../atoms/scroll-area.js";
import { cn as t } from "../../lib/utils/cn.js";
import { Sidebar as n, SidebarProvider as r } from "../sidebar.js";
import { getLabels as i } from "./navigation.js";
import { AppSidebarNavItem as a } from "./AppSidebarNavItem.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/layout/app-shell/AppSidebar.tsx
function c({ navigation: n, currentPath: r, renderLink: c, brand: l, headerActions: u, top: d, footer: f, labels: p, onNavigate: m, density: h = "standard", headerClassName: g, topClassName: _, navigationClassName: v, groupClassName: y, groupLabelClassName: b, footerClassName: x, itemClassName: S, groupTriggerBehavior: C = "select" }) {
	let w = i(p);
	return /* @__PURE__ */ s("div", {
		className: "flex h-full min-h-0 w-full flex-col",
		children: [
			/* @__PURE__ */ s("div", {
				className: t("flex h-14 shrink-0 items-center gap-2 border-b border-sidebar-border px-3", g),
				children: [/* @__PURE__ */ o("div", {
					className: "min-w-0 flex-1 overflow-hidden",
					children: l
				}), u ? /* @__PURE__ */ o("div", {
					className: "flex shrink-0 items-center gap-0.5",
					children: u
				}) : null]
			}),
			d ? /* @__PURE__ */ o("div", {
				className: t("shrink-0 p-2", _),
				children: d
			}) : null,
			/* @__PURE__ */ o(e, {
				className: "min-h-0 flex-1",
				children: /* @__PURE__ */ o("nav", {
					"aria-label": w.navigation,
					className: t("grid gap-3 p-2", v),
					children: n.map((e) => /* @__PURE__ */ s("div", {
						className: t("grid gap-1", y, e.className),
						...e.attributes,
						children: [e.label ? /* @__PURE__ */ o("div", {
							className: t("px-2 py-1 text-xs font-medium text-sidebar-foreground/70", b, e.labelClassName),
							children: e.label
						}) : null, /* @__PURE__ */ o("ul", {
							className: t("grid gap-1", e.itemsClassName),
							children: e.items.map((e) => /* @__PURE__ */ o(a, {
								item: e,
								currentPath: r,
								renderLink: c,
								onNavigate: m,
								density: h,
								itemClassName: S,
								labels: w,
								groupTriggerBehavior: C
							}, e.id))
						})]
					}, e.id))
				})
			}),
			f ? /* @__PURE__ */ o("div", {
				className: t("shrink-0 p-2", x),
				children: f
			}) : null
		]
	});
}
function l({ navigation: e, currentPath: t, renderLink: r, brand: a, headerActions: s, top: l, footer: u, className: d, density: f = "standard", mobile: p = !1, style: m, labels: h, onNavigate: g, headerClassName: _, topClassName: v, navigationClassName: y, groupClassName: b, groupLabelClassName: x, footerClassName: S, itemClassName: C, groupTriggerBehavior: w = "select", ...T }) {
	let E = i(h);
	return /* @__PURE__ */ o(n, {
		...T,
		"data-slot": "app-sidebar",
		"data-mobile": p || void 0,
		"data-density": f,
		collapsible: p ? "none" : "offcanvas",
		desktopPosition: "container",
		labels: {
			title: E.navigation,
			description: E.navigationDescription
		},
		className: d,
		style: m,
		children: /* @__PURE__ */ o(c, {
			navigation: e,
			currentPath: t,
			renderLink: r,
			brand: a,
			headerActions: s,
			top: l,
			footer: u,
			labels: h,
			onNavigate: g,
			density: f,
			headerClassName: _,
			topClassName: v,
			navigationClassName: y,
			groupClassName: b,
			groupLabelClassName: x,
			footerClassName: S,
			itemClassName: C,
			groupTriggerBehavior: w
		})
	});
}
function u({ density: e = "standard", width: n, mobileWidth: a, mobile: s = !1, labels: c, ...u }) {
	let d = i(c), f = n ?? (e === "comfortable" ? "16.25rem" : "16rem"), p = a ?? (e === "comfortable" ? "16.25rem" : "18rem");
	return /* @__PURE__ */ o(r, {
		open: !0,
		isMobile: s,
		width: s ? p : f,
		mobileWidth: p,
		labels: {
			title: d.navigation,
			description: d.navigationDescription,
			toggle: d.openSidebar
		},
		className: t("w-auto", s && "h-full"),
		children: /* @__PURE__ */ o(l, {
			...u,
			labels: c,
			density: e,
			mobile: s
		})
	});
}
export { u as AppSidebar, l as AppSidebarPanel };
