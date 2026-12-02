"use client";
import * as e from "react";
import { Slot as t } from "@radix-ui/react-slot";
import { cva as n } from "class-variance-authority";
import { PanelLeftIcon as r } from "lucide-react";
import { Button as i } from "../atoms/button.js";
import { Input as a } from "../atoms/input.js";
import { Separator as o } from "../atoms/separator.js";
import { Sheet as s, SheetContent as c, SheetDescription as l, SheetHeader as u, SheetTitle as d } from "../atoms/sheet.js";
import { Skeleton as f } from "../atoms/skeleton.js";
import { Tooltip as p, TooltipContent as m, TooltipProvider as h, TooltipTrigger as g } from "../atoms/tooltip.js";
import { cn as _ } from "../lib/utils/cn.js";
import { jsx as v, jsxs as y } from "react/jsx-runtime";
// src/layout/sidebar.tsx
var b = {
	title: "Sidebar",
	description: "Displays the mobile sidebar.",
	toggle: "Toggle sidebar"
}, x = e.createContext(null);
function S() {
	let t = e.useContext(x);
	if (!t) throw Error("useSidebar must be used within a SidebarProvider.");
	return t;
}
function C(t) {
	let [n, r] = e.useState(!1);
	return e.useEffect(() => {
		if (t !== void 0) return;
		let e = window.matchMedia("(max-width: 767.98px)"), n = () => r(e.matches);
		return n(), e.addEventListener("change", n), () => e.removeEventListener("change", n);
	}, [t]), t ?? n;
}
function w({ defaultOpen: t = !0, open: n, onOpenChange: r, defaultMobileOpen: i = !1, mobileOpen: a, onMobileOpenChange: o, isMobile: s, width: c = "16.25rem", mobileWidth: l = "16.25rem", iconWidth: u = "3rem", persistenceCookie: d = !1, persistenceMaxAge: f = 604800, keyboardShortcut: p = !1, tooltipDelayDuration: m = 0, labels: g, className: y, style: S, children: w, ...T }) {
	let E = C(s), D = e.useMemo(() => ({
		...b,
		...g
	}), [g]), [O, k] = e.useState(t), [A, j] = e.useState(i), M = n ?? O, N = a ?? A, P = e.useRef(M), F = e.useRef(N);
	P.current = M, F.current = N;
	let I = e.useCallback((e) => {
		let t = typeof e == "function" ? e(P.current) : e;
		P.current = t, n === void 0 && k(t), r?.(t), d && typeof document < "u" && (document.cookie = `${d}=${t}; path=/; max-age=${f}`);
	}, [
		r,
		n,
		d,
		f
	]), L = e.useCallback((e) => {
		let t = typeof e == "function" ? e(F.current) : e;
		F.current = t, a === void 0 && j(t), o?.(t);
	}, [a, o]), R = e.useCallback(() => {
		E ? L((e) => !e) : I((e) => !e);
	}, [
		E,
		I,
		L
	]);
	e.useEffect(() => {
		if (!p) return;
		let e = (e) => {
			let t = e.target;
			e.defaultPrevented || e.repeat || t instanceof window.HTMLElement && (t.isContentEditable || t.matches("input, textarea, select")) || e.key.toLowerCase() === p.toLowerCase() && (e.metaKey || e.ctrlKey) && (e.preventDefault(), R());
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [p, R]);
	let z = M ? "expanded" : "collapsed", B = e.useMemo(() => ({
		state: z,
		open: M,
		setOpen: I,
		openMobile: N,
		setOpenMobile: L,
		isMobile: E,
		toggleSidebar: R,
		labels: D
	}), [
		E,
		M,
		N,
		D,
		I,
		L,
		z,
		R
	]), V = {
		...S,
		"--sidebar-width": c,
		"--sidebar-width-mobile": l,
		"--sidebar-width-icon": u
	};
	return /* @__PURE__ */ v(x.Provider, {
		value: B,
		children: /* @__PURE__ */ v(h, {
			delayDuration: m,
			children: /* @__PURE__ */ v("div", {
				"data-slot": "sidebar-wrapper",
				style: V,
				className: _("group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex h-dvh w-full", y),
				...T,
				children: w
			})
		})
	});
}
function T({ side: e = "left", variant: t = "sidebar", collapsible: n = "offcanvas", desktopPosition: r = "viewport", innerClassName: i, labels: a, className: o, children: f, ...p }) {
	let { isMobile: m, state: h, openMobile: g, setOpenMobile: b, labels: x } = S(), C = {
		...x,
		...a
	};
	return n === "none" ? /* @__PURE__ */ v("div", {
		"data-slot": "sidebar",
		className: _("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground", i, o),
		...p,
		children: f
	}) : m ? /* @__PURE__ */ v(s, {
		open: g,
		onOpenChange: b,
		children: /* @__PURE__ */ y(c, {
			"data-sidebar": "sidebar",
			"data-slot": "sidebar",
			"data-mobile": "true",
			className: _("w-(--sidebar-width-mobile) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden", i, o),
			side: e,
			...p,
			children: [/* @__PURE__ */ y(u, {
				className: "sr-only",
				children: [/* @__PURE__ */ v(d, { children: C.title }), /* @__PURE__ */ v(l, { children: C.description })]
			}), /* @__PURE__ */ v("div", {
				className: "flex h-full w-full flex-col",
				children: f
			})]
		})
	}) : r === "container" ? /* @__PURE__ */ v("div", {
		"data-sidebar": "sidebar",
		"data-slot": "sidebar",
		"data-state": h,
		"data-collapsible": h === "collapsed" ? n : "",
		"data-variant": t,
		"data-side": e,
		className: _("group peer hidden h-full w-(--sidebar-width) shrink-0 flex-col bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-linear md:flex", "data-[collapsible=offcanvas]:w-0 data-[collapsible=offcanvas]:overflow-hidden", "data-[collapsible=icon]:w-(--sidebar-width-icon)", t === "floating" || t === "inset" ? "m-2 rounded-lg border border-sidebar-border shadow-sm" : e === "left" ? "border-r border-sidebar-border" : "border-l border-sidebar-border", o),
		...p,
		children: /* @__PURE__ */ v("div", {
			"data-slot": "sidebar-inner",
			className: _("flex h-full w-full flex-col", i),
			children: f
		})
	}) : /* @__PURE__ */ y("div", {
		className: "group peer hidden text-sidebar-foreground md:block",
		"data-state": h,
		"data-collapsible": h === "collapsed" ? n : "",
		"data-variant": t,
		"data-side": e,
		"data-slot": "sidebar",
		children: [/* @__PURE__ */ v("div", {
			"data-slot": "sidebar-gap",
			className: _("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", t === "floating" || t === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)")
		}), /* @__PURE__ */ v("div", {
			"data-slot": "sidebar-container",
			className: _("fixed inset-y-0 z-10 hidden h-dvh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex", e === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", t === "floating" || t === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", o),
			...p,
			children: /* @__PURE__ */ v("div", {
				"data-sidebar": "sidebar",
				"data-slot": "sidebar-inner",
				className: _("flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-sm", i),
				children: f
			})
		})]
	});
}
function E({ className: e, onClick: t, children: n, type: a = "button", "aria-label": o, title: s, ...c }) {
	let { labels: l, toggleSidebar: u } = S();
	return /* @__PURE__ */ v(i, {
		"data-sidebar": "trigger",
		"data-slot": "sidebar-trigger",
		variant: "ghost",
		size: "icon",
		type: a,
		"aria-label": o ?? l.toggle,
		title: s ?? l.toggle,
		className: _("size-7", e),
		onClick: (e) => {
			t?.(e), e.defaultPrevented || u();
		},
		...c,
		children: n ?? /* @__PURE__ */ v(r, {})
	});
}
function D({ className: e, type: t = "button", "aria-label": n, title: r, onClick: a, ...o }) {
	let { labels: s, toggleSidebar: c } = S();
	return /* @__PURE__ */ v(i, {
		type: t,
		variant: "ghost",
		size: "none",
		"data-sidebar": "rail",
		"data-slot": "sidebar-rail",
		"aria-label": n ?? s.toggle,
		tabIndex: -1,
		onClick: (e) => {
			a?.(e), e.defaultPrevented || c();
		},
		title: r ?? s.toggle,
		className: _("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex", "hover:bg-transparent hover:text-inherit dark:hover:bg-transparent", "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize", "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize", "group-data-[side=left]:-right-4 group-data-[side=right]:left-0", "hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full", "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2", "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2", e),
		...o
	});
}
function O({ className: e, ...t }) {
	return /* @__PURE__ */ v("main", {
		"data-slot": "sidebar-inset",
		className: _("relative flex min-h-0 w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2", e),
		...t
	});
}
function k({ className: e, ...t }) {
	return /* @__PURE__ */ v(a, {
		"data-slot": "sidebar-input",
		"data-sidebar": "input",
		className: _("h-8 w-full bg-background shadow-none", e),
		...t
	});
}
function A({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-header",
		"data-sidebar": "header",
		className: _("flex flex-col gap-2 p-2", e),
		...t
	});
}
function j({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-footer",
		"data-sidebar": "footer",
		className: _("flex flex-col gap-2 p-2", e),
		...t
	});
}
function M({ className: e, ...t }) {
	return /* @__PURE__ */ v(o, {
		"data-slot": "sidebar-separator",
		"data-sidebar": "separator",
		className: _("mx-2 bg-sidebar-border data-[orientation=horizontal]:w-auto", e),
		...t
	});
}
function N({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-content",
		"data-sidebar": "content",
		className: _("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", e),
		...t
	});
}
function P({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-group",
		"data-sidebar": "group",
		className: _("relative flex w-full min-w-0 flex-col p-2", e),
		...t
	});
}
function F({ className: e, asChild: n = !1, ...r }) {
	return /* @__PURE__ */ v(n ? t : "div", {
		"data-slot": "sidebar-group-label",
		"data-sidebar": "group-label",
		className: _("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", e),
		...r
	});
}
function I({ className: e, asChild: n = !1, type: r, ...i }) {
	return /* @__PURE__ */ v(n ? t : "button", {
		"data-slot": "sidebar-group-action",
		"data-sidebar": "group-action",
		type: n ? void 0 : r ?? "button",
		className: _("absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "group-data-[collapsible=icon]:hidden", e),
		...i
	});
}
function L({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-group-content",
		"data-sidebar": "group-content",
		className: _("w-full text-sm", e),
		...t
	});
}
function R({ className: e, ...t }) {
	return /* @__PURE__ */ v("ul", {
		"data-slot": "sidebar-menu",
		"data-sidebar": "menu",
		className: _("flex w-full min-w-0 flex-col gap-1", e),
		...t
	});
}
function z({ className: e, ...t }) {
	return /* @__PURE__ */ v("li", {
		"data-slot": "sidebar-menu-item",
		"data-sidebar": "menu-item",
		className: _("group/menu-item relative", e),
		...t
	});
}
var B = n("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-normal text-foreground outline-none ring-sidebar-ring transition-[width,height,padding] [&>svg]:text-muted-foreground hover:bg-accent hover:text-foreground hover:[&>svg]:text-foreground focus-visible:ring-2 active:bg-accent/90 active:text-foreground active:[&>svg]:text-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-muted data-[active=true]:font-medium data-[active=true]:text-foreground data-[active=true]:[&>svg]:text-foreground data-[state=open]:hover:bg-accent data-[state=open]:hover:text-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
	variants: {
		variant: {
			default: "",
			outline: "bg-background text-foreground shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-accent hover:shadow-[0_0_0_1px_var(--border)]"
		},
		size: {
			default: "h-8 text-sm",
			sm: "h-7 text-xs",
			lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function V({ asChild: n = !1, isActive: r = !1, variant: i = "default", size: a = "default", tooltip: o, className: s, onClick: c, type: l, ...u }) {
	let d = n ? t : "button", { isMobile: f, state: h, setOpenMobile: b } = S(), x = e.useCallback((e) => {
		c?.(e), n && f && !e.defaultPrevented && b(!1);
	}, [
		n,
		f,
		c,
		b
	]), C = /* @__PURE__ */ v(d, {
		"data-slot": "sidebar-menu-button",
		"data-sidebar": "menu-button",
		"data-size": a,
		"data-active": r,
		type: n ? void 0 : l ?? "button",
		className: _(B({
			variant: i,
			size: a
		}), s),
		onClick: x,
		...u
	});
	return o ? /* @__PURE__ */ y(p, { children: [/* @__PURE__ */ v(g, {
		asChild: !0,
		children: C
	}), /* @__PURE__ */ v(m, {
		side: "right",
		align: "center",
		hidden: h !== "collapsed" || f,
		...typeof o == "string" ? { children: o } : o
	})] }) : C;
}
function H({ className: e, asChild: n = !1, showOnHover: r = !1, type: i, ...a }) {
	return /* @__PURE__ */ v(n ? t : "button", {
		"data-slot": "sidebar-menu-action",
		"data-sidebar": "menu-action",
		type: n ? void 0 : i ?? "button",
		className: _("absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "peer-data-[size=sm]/menu-button:top-1 peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", r && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0", e),
		...a
	});
}
function U({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-menu-badge",
		"data-sidebar": "menu-badge",
		className: _("pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground select-none", "peer-data-[size=sm]/menu-button:top-1 peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", e),
		...t
	});
}
function W({ className: e, showIcon: t = !1, width: n = "70%", ...r }) {
	let i = { "--skeleton-width": n };
	return /* @__PURE__ */ y("div", {
		"data-slot": "sidebar-menu-skeleton",
		"data-sidebar": "menu-skeleton",
		className: _("flex h-8 items-center gap-2 rounded-md px-2", e),
		...r,
		children: [t ? /* @__PURE__ */ v(f, {
			className: "size-4 rounded-md",
			"data-sidebar": "menu-skeleton-icon"
		}) : null, /* @__PURE__ */ v(f, {
			className: "h-4 max-w-(--skeleton-width) flex-1",
			"data-sidebar": "menu-skeleton-text",
			style: i
		})]
	});
}
function G({ className: e, ...t }) {
	return /* @__PURE__ */ v("ul", {
		"data-slot": "sidebar-menu-sub",
		"data-sidebar": "menu-sub",
		className: _("mx-2 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden", e),
		...t
	});
}
function K({ className: e, ...t }) {
	return /* @__PURE__ */ v("li", {
		"data-slot": "sidebar-menu-sub-item",
		"data-sidebar": "menu-sub-item",
		className: _("group/menu-sub-item relative", e),
		...t
	});
}
function q({ asChild: e = !1, size: n = "md", isActive: r = !1, className: i, ...a }) {
	return /* @__PURE__ */ v(e ? t : "a", {
		"data-slot": "sidebar-menu-sub-button",
		"data-sidebar": "menu-sub-button",
		"data-size": n,
		"data-active": r,
		className: _("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", "data-[active=true]:bg-muted data-[active=true]:font-medium data-[active=true]:text-foreground", n === "sm" ? "text-xs" : "text-sm", "group-data-[collapsible=icon]:hidden", i),
		...a
	});
}
export { T as Sidebar, N as SidebarContent, j as SidebarFooter, P as SidebarGroup, I as SidebarGroupAction, L as SidebarGroupContent, F as SidebarGroupLabel, A as SidebarHeader, k as SidebarInput, O as SidebarInset, R as SidebarMenu, H as SidebarMenuAction, U as SidebarMenuBadge, V as SidebarMenuButton, z as SidebarMenuItem, W as SidebarMenuSkeleton, G as SidebarMenuSub, q as SidebarMenuSubButton, K as SidebarMenuSubItem, w as SidebarProvider, D as SidebarRail, M as SidebarSeparator, E as SidebarTrigger, B as sidebarMenuButtonVariants, S as useSidebar };
