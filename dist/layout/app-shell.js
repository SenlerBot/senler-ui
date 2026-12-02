"use client";
import * as e from "react";
import { cn as t } from "../lib/utils/cn.js";
import { SidebarProvider as n } from "./sidebar.js";
import { getLabels as r } from "./app-shell/navigation.js";
import { AppSidebar as i, AppSidebarPanel as a } from "./app-shell/AppSidebar.js";
import { AppHeader as o } from "./app-shell/AppHeader.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/layout/app-shell.tsx
function l({ navigation: i, currentPath: l, renderLink: u, brand: d, sidebarHeaderActions: f, sidebarTop: p, sidebarFooter: m, headerTitle: h, headerBreadcrumbs: g, headerActions: _, children: v, closeMobileOnPathChange: y = !0, mobileSidebarOpen: b, defaultMobileSidebarOpen: x = !1, onMobileSidebarOpenChange: S, renderHeader: C, labels: w, sidebarDensity: T = "standard", sidebarWidth: E, sidebarMobileWidth: D, sidebarHeaderClassName: O, sidebarTopClassName: k, sidebarNavigationClassName: A, sidebarGroupClassName: j, sidebarGroupLabelClassName: M, sidebarFooterClassName: N, sidebarItemClassName: P, sidebarGroupTriggerBehavior: F = "select", sidebarClassName: I, headerClassName: L, mainClassName: R, className: z, ...B }) {
	let V = r(w), H = E ?? (T === "comfortable" ? "16.25rem" : "16rem"), U = D ?? (T === "comfortable" ? "16.25rem" : "18rem"), [W, G] = e.useState(x), K = b ?? W, q = e.useCallback((e) => {
		b === void 0 && G(e), S?.(e);
	}, [b, S]), J = e.useRef(l);
	e.useEffect(() => {
		y && J.current !== l && q(!1), J.current = l;
	}, [
		y,
		l,
		q
	]);
	let Y = e.useCallback(() => {
		q(!0);
	}, [q]), X = e.useCallback(() => {
		q(!1);
	}, [q]), Z = e.useCallback(() => {
		q(!K);
	}, [K, q]), Q = {
		navigation: i,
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
	return /* @__PURE__ */ c(n, {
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
		className: t("flex h-dvh min-h-0 w-full overflow-hidden bg-background text-foreground", z),
		...B,
		children: [/* @__PURE__ */ s(a, {
			...Q,
			className: I
		}), /* @__PURE__ */ c("div", {
			className: "flex h-full min-h-0 min-w-0 flex-1 flex-col",
			children: [C ? C($) : /* @__PURE__ */ s(o, {
				title: h,
				breadcrumbs: g,
				actions: _,
				renderLink: u,
				labels: w,
				onSidebarOpen: $.openMobileSidebar,
				className: L
			}), /* @__PURE__ */ s("main", {
				"data-slot": "app-shell-main",
				className: t("min-h-0 flex-1 overflow-auto", R),
				children: v
			})]
		})]
	});
}
export { o as AppHeader, l as AppShell, i as AppSidebar };
