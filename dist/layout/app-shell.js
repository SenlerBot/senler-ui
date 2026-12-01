"use client";
import { cn as e } from "../lib/utils/cn.js";
import { SidebarProvider as t } from "./sidebar.js";
import { getLabels as n } from "./app-shell/navigation.js";
import { AppSidebar as r, AppSidebarPanel as i } from "./app-shell/AppSidebar.js";
import { AppHeader as a } from "./app-shell/AppHeader.js";
import * as o from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/layout/app-shell.tsx
function l({ navigation: r, currentPath: l, renderLink: u, brand: d, sidebarHeaderActions: f, sidebarTop: p, sidebarFooter: m, headerTitle: h, headerBreadcrumbs: g, headerActions: _, children: v, closeMobileOnPathChange: y = !0, mobileSidebarOpen: b, defaultMobileSidebarOpen: x = !1, onMobileSidebarOpenChange: S, renderHeader: C, labels: w, sidebarDensity: T = "standard", sidebarWidth: E, sidebarMobileWidth: D, sidebarHeaderClassName: O, sidebarTopClassName: k, sidebarNavigationClassName: A, sidebarGroupClassName: j, sidebarGroupLabelClassName: M, sidebarFooterClassName: N, sidebarItemClassName: P, sidebarGroupTriggerBehavior: F = "select", sidebarClassName: I, headerClassName: L, mainClassName: R, className: z, ...B }) {
	let V = n(w), H = E ?? (T === "comfortable" ? "16.25rem" : "16rem"), U = D ?? (T === "comfortable" ? "16.25rem" : "18rem"), [W, G] = o.useState(x), K = b ?? W, q = o.useCallback((e) => {
		b === void 0 && G(e), S?.(e);
	}, [b, S]), J = o.useRef(l);
	o.useEffect(() => {
		y && J.current !== l && q(!1), J.current = l;
	}, [
		y,
		l,
		q
	]);
	let Y = o.useCallback(() => {
		q(!0);
	}, [q]), X = o.useCallback(() => {
		q(!1);
	}, [q]), Z = o.useCallback(() => {
		q(!K);
	}, [K, q]), Q = {
		navigation: r,
		currentPath: l,
		renderLink: u,
		brand: d,
		headerActions: f,
		top: p,
		footer: m,
		labels: w,
		density: T,
		headerClassName: O,
		topClassName: k,
		navigationClassName: A,
		groupClassName: j,
		groupLabelClassName: M,
		footerClassName: N,
		itemClassName: P,
		groupTriggerBehavior: F,
		onNavigate: X
	}, $ = {
		mobileSidebarOpen: K,
		openMobileSidebar: Y,
		closeMobileSidebar: X,
		toggleMobileSidebar: Z
	};
	return /* @__PURE__ */ c(t, {
		open: !0,
		mobileOpen: K,
		onMobileOpenChange: q,
		width: H,
		mobileWidth: U,
		labels: {
			title: V.navigation,
			description: V.navigationDescription,
			toggle: V.openSidebar
		},
		"data-slot": "app-shell",
		className: e("flex h-dvh min-h-0 w-full overflow-hidden bg-background text-foreground", z),
		...B,
		children: [/* @__PURE__ */ s(i, {
			...Q,
			className: I
		}), /* @__PURE__ */ c("div", {
			className: "flex h-full min-h-0 min-w-0 flex-1 flex-col",
			children: [C ? C($) : /* @__PURE__ */ s(a, {
				title: h,
				breadcrumbs: g,
				actions: _,
				renderLink: u,
				labels: w,
				onSidebarOpen: $.openMobileSidebar,
				className: L
			}), /* @__PURE__ */ s("main", {
				"data-slot": "app-shell-main",
				className: e("min-h-0 flex-1 overflow-auto", R),
				children: v
			})]
		})]
	});
}
export { a as AppHeader, l as AppShell, r as AppSidebar };
