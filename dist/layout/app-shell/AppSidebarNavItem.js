"use client";
import { Badge as e } from "../../atoms/badge.js";
import { cn as t } from "../../lib/utils/cn.js";
import { callNavigationHandlers as n, getItemTitle as r, isItemActive as i } from "./navigation.js";
import * as a from "react";
import { ChevronDownIcon as o } from "lucide-react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
// src/layout/app-shell/AppSidebarNavItem.tsx
function u({ item: d, currentPath: f, renderLink: p, onNavigate: m, density: h, itemClassName: g, labels: _, groupTriggerBehavior: v, depth: y = 0 }) {
	let b = i(d, f), x = r(d), S = d.icon, C = !!d.items?.length, w = a.useId(), [T, E] = a.useState(d.defaultOpen ?? b), D = a.useRef(b), O = a.useRef(f), k = C && v === "toggle", A = C && (k ? d.expanded ?? T : d.expanded ?? (b || d.defaultOpen === !0));
	a.useEffect(() => {
		let e = b && !D.current, t = b && O.current !== f;
		D.current = b, O.current = f, k && (e || t) && d.expanded === void 0 && E(!0);
	}, [
		b,
		f,
		d.expanded,
		k
	]);
	let j = typeof g == "function" ? g(d, {
		active: b,
		depth: y,
		expanded: A,
		hasChildren: C
	}) : g, M = t("group/app-shell-nav-item flex w-full cursor-pointer items-center text-sm outline-none transition-colors", "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground", "focus-visible:ring-2 focus-visible:ring-sidebar-ring disabled:pointer-events-none disabled:opacity-50", "aria-disabled:pointer-events-none aria-disabled:opacity-50", b && "bg-muted font-medium text-foreground", h === "comfortable" ? "h-9 gap-1.5 rounded-[10px] px-2.5 font-medium" : "h-8 gap-2 rounded-md px-2", y > 0 && (h === "comfortable" ? "h-8 text-[13px] text-sidebar-foreground/80" : "h-7 text-[13px] text-sidebar-foreground/80"), j, d.className), N = (n) => /* @__PURE__ */ l(s, { children: [
		S ? /* @__PURE__ */ c(S, { className: "size-4 shrink-0 text-muted-foreground group-hover/app-shell-nav-item:text-inherit" }) : null,
		/* @__PURE__ */ c("span", {
			className: "min-w-0 flex-1 truncate",
			children: d.label
		}),
		d.badge !== void 0 && d.badgeAppearance !== "plain" ? /* @__PURE__ */ c(e, {
			variant: "secondary",
			className: "ml-auto max-w-16 rounded-full px-1.5 py-0 text-[11px]",
			children: d.badge
		}) : null,
		d.badge !== void 0 && d.badgeAppearance === "plain" ? /* @__PURE__ */ c("span", {
			className: "ml-auto shrink-0 text-[13px] font-medium tabular-nums text-muted-foreground",
			children: d.badge
		}) : null,
		d.trailing,
		n ? /* @__PURE__ */ c(o, {
			"aria-hidden": "true",
			className: t("size-4 shrink-0 text-muted-foreground transition-transform", A && "rotate-180")
		}) : null
	] }), P = (e) => {
		d.expanded === void 0 && E(e), d.onExpandedChange?.(e);
	}, F = () => {
		d.disabled || n(d, m);
	}, I = () => {
		d.disabled || P(!A);
	}, L = (e) => {
		d.disabled ? e.preventDefault() : n(d, m);
	}, R;
	if (d.href && !d.disabled) {
		let e = p({
			item: d,
			href: d.href,
			className: t(M, k && "min-w-0 flex-1"),
			children: N(!1),
			title: x,
			onClick: L,
			"aria-current": b ? "page" : void 0,
			...d.attributes
		});
		R = k ? /* @__PURE__ */ l("div", {
			className: "flex min-w-0 items-center gap-1",
			children: [e, /* @__PURE__ */ c("button", {
				type: "button",
				"data-slot": "app-sidebar-disclosure",
				className: t("flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors", "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring"),
				"aria-controls": w,
				"aria-expanded": A,
				"aria-label": `${A ? _.collapseNavigationGroup : _.expandNavigationGroup}: ${x}`,
				title: `${A ? _.collapseNavigationGroup : _.expandNavigationGroup}: ${x}`,
				onClick: I,
				children: /* @__PURE__ */ c(o, {
					"aria-hidden": "true",
					className: t("size-4 transition-transform", A && "rotate-180")
				})
			})]
		}) : e;
	} else R = /* @__PURE__ */ c("button", {
		type: "button",
		className: M,
		disabled: d.disabled,
		"aria-current": b ? "page" : void 0,
		"aria-controls": k ? w : void 0,
		"aria-expanded": k ? A : void 0,
		"aria-disabled": d.disabled || void 0,
		title: x,
		onClick: k ? I : F,
		...d.attributes,
		children: N(k)
	});
	return /* @__PURE__ */ l("li", {
		className: "min-w-0",
		children: [R, A ? /* @__PURE__ */ c("ul", {
			id: w,
			className: t("mt-1 grid gap-1 border-l border-sidebar-border pl-3", d.childrenClassName),
			children: d.items?.map((e) => /* @__PURE__ */ c(u, {
				item: e,
				currentPath: f,
				renderLink: p,
				onNavigate: m,
				density: h,
				itemClassName: g,
				labels: _,
				groupTriggerBehavior: v,
				depth: y + 1
			}, e.id))
		}) : null]
	});
}
export { u as AppSidebarNavItem };
